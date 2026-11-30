import Foundation
import Vision
import CoreImage

// uso: swift scontorna.swift <foto> <cartella-uscita> <prefisso>
let a = CommandLine.arguments
let url = URL(fileURLWithPath: a[1])
let ctx = CIContext()
guard let img = CIImage(contentsOf: url, options: [.applyOrientationProperty: true]) else { fatalError("foto non leggibile") }
let req = VNGenerateForegroundInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: img)
try h.perform([req])
guard let r = req.results?.first else { print("nessun soggetto"); exit(1) }
print("soggetti:", r.allInstances.count)
for i in r.allInstances {
    let pb = try r.generateMaskedImage(ofInstances: IndexSet(integer: i), from: h, croppedToInstancesExtent: true)
    let ci = CIImage(cvPixelBuffer: pb)
    let out = URL(fileURLWithPath: "\(a[2])/\(a[3])-\(i).png")
    try ctx.writePNGRepresentation(of: ci, to: out, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    print(i, Int(ci.extent.width), "x", Int(ci.extent.height))
}
