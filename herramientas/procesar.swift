// Procesa una foto para la web con CoreImage (motor de imágenes de macOS).
// Uso: swift procesar.swift entrada salida ancho calidad [opciones]
//   --recorte x,y,w,h    recorta antes de achicar
//   --tapar x,y,w,h      pixela una zona (se puede repetir)
//   --difuminar x,y,w,h  desenfoca una zona con bordes suaves (se puede repetir)
//   --tono               aplica el tono cálido del sitio
// Coordenadas en píxeles de la imagen YA orientada (derecha), con origen arriba a la izquierda.
// Acepta HEIC del iPhone. Después pasar SIEMPRE limpiar_jpeg.py: CoreImage deja un bloque EXIF mínimo.
// Ojo en zsh: si guardás opciones en una variable, usala como ${=VAR} (si no, llegan como un solo argumento).
import Foundation
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 5 else { print("faltan argumentos"); exit(1) }
let entrada = URL(fileURLWithPath: args[1]), salida = URL(fileURLWithPath: args[2])
let ancho = Double(args[3])!, calidad = Double(args[4])!

func rect(_ s: String) -> CGRect {
    let n = s.split(separator: ",").map { Double($0)! }
    return CGRect(x: n[0], y: n[1], width: n[2], height: n[3])
}
var recorte: CGRect? = nil
var tapar: [CGRect] = []
var difuminar: [CGRect] = []
var tono = false
var i = 5
while i < args.count {
    if args[i] == "--tono" { tono = true; i += 1; continue }
    if args[i] == "--recorte" { recorte = rect(args[i + 1]) }
    if args[i] == "--tapar" { tapar.append(rect(args[i + 1])) }
    if args[i] == "--difuminar" { difuminar.append(rect(args[i + 1])) }
    i += 2
}

// applyOrientationProperty: rota los píxeles según la etiqueta EXIF (la foto queda derecha)
guard var img = CIImage(contentsOf: entrada, options: [.applyOrientationProperty: true]) else {
    print("no se pudo abrir"); exit(1)
}
let alto = img.extent.height
// CoreImage tiene el origen ABAJO a la izquierda: convertimos desde "arriba a la izquierda"
func aCI(_ r: CGRect) -> CGRect { CGRect(x: r.minX, y: alto - r.maxY, width: r.width, height: r.height) }

// Tapar: pixelado grueso de la zona, pegado encima de la imagen original
for r in tapar {
    let zona = aCI(r)
    let pixelado = img.clampedToExtent()
        .applyingFilter("CIPixellate", parameters: [kCIInputScaleKey: max(zona.width, zona.height) / 6,
                                                    kCIInputCenterKey: CIVector(x: zona.midX, y: zona.midY)])
        .cropped(to: zona)
    img = pixelado.composited(over: img)
}

// Difuminar: desenfoque fuerte con bordes suaves (máscara blanca desenfocada), queda integrado
for r in difuminar {
    let zona = aCI(r)
    let borroso = img.clampedToExtent().applyingFilter("CIGaussianBlur", parameters: [kCIInputRadiusKey: 38])
    let negro = CIImage(color: CIColor(red: 0, green: 0, blue: 0)).cropped(to: img.extent)
    let blanco = CIImage(color: CIColor(red: 1, green: 1, blue: 1)).cropped(to: zona)
    let m = blanco.composited(over: negro).clampedToExtent()
        .applyingFilter("CIGaussianBlur", parameters: [kCIInputRadiusKey: 14])
        .cropped(to: img.extent)
    img = borroso.cropped(to: img.extent).applyingFilter("CIBlendWithMask",
        parameters: [kCIInputBackgroundImageKey: img, kCIInputMaskImageKey: m])
}

// Tono cálido suave, igual en todas las fotos del sitio
if tono {
    img = img.applyingFilter("CIColorControls", parameters: [kCIInputSaturationKey: 0.9, kCIInputContrastKey: 1.03])
        .applyingFilter("CITemperatureAndTint", parameters: ["inputNeutral": CIVector(x: 6500, y: 0), "inputTargetNeutral": CIVector(x: 5900, y: 0)])
}

if let r = recorte { img = img.cropped(to: aCI(r)) }
img = img.transformed(by: CGAffineTransform(translationX: -img.extent.minX, y: -img.extent.minY))
let escala = ancho / img.extent.width
img = img.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: escala, kCIInputAspectRatioKey: 1.0])

let contexto = CIContext()
guard let cg = contexto.createCGImage(img, from: img.extent),
      let destino = CGImageDestinationCreateWithURL(salida as CFURL, UTType.jpeg.identifier as CFString, 1, nil) else {
    print("no se pudo crear la salida"); exit(1)
}
// Solo pasamos la calidad: ninguna otra propiedad, así no se copian metadatos
CGImageDestinationAddImage(destino, cg, [kCGImageDestinationLossyCompressionQuality: calidad] as CFDictionary)
CGImageDestinationFinalize(destino)
print("ok \(salida.lastPathComponent): \(cg.width)x\(cg.height)")
