// swift tools/team-portraits.swift <in.jpg> <out-prefix>
// Makes one team portrait match the others (2026-12-09, the founder: same crop, same colours, same background).
// On this Mac only, nothing is uploaded:
//  - Apple Vision cuts the person out of the photo and finds the face;
//  - the face is scaled to the same height and put at the same place on an 800 x 800 square;
//  - the person sits on one shared background, the site's night blue with a soft violet light behind the head;
//  - every photo gets the same grade (a little less colour, a little more contrast, a cool shadow).
// Writes <out-prefix>.jpg (800) and <out-prefix>-400.jpg. The originals are in team-src/.
import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins
import ImageIO
import UniformTypeIdentifiers

let S: CGFloat = 800
let FACE_H: CGFloat = 0.27 * S        // face box height on the square
let FACE_CY: CGFloat = S - 0.39 * S   // face centre, from the bottom (CoreImage's origin)

let args = CommandLine.arguments
guard args.count == 3, let src = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else {
  print("usage: team-portraits <in.jpg> <out-prefix>"); exit(1)
}
let img = src.transformed(by: CGAffineTransform(translationX: -src.extent.minX, y: -src.extent.minY))
let W = img.extent.width, H = img.extent.height

let handler = VNImageRequestHandler(ciImage: img)
let maskReq = VNGenerateForegroundInstanceMaskRequest()
let faceReq = VNDetectFaceRectanglesRequest()
try handler.perform([maskReq, faceReq])
guard let found = maskReq.results?.first else { print("no person found"); exit(1) }
guard let face = faceReq.results?.max(by: { $0.boundingBox.height < $1.boundingBox.height }) else { print("no face found"); exit(1) }

// the mask, eased in by a pixel and softened so a light old background leaves no rim
let maskBuf = try found.generateScaledMaskForImage(forInstances: found.allInstances, from: handler)
var mask = CIImage(cvPixelBuffer: maskBuf)
mask = mask.applyingFilter("CIMorphologyMinimum", parameters: ["inputRadius": 2.0])
  .applyingGaussianBlur(sigma: 0.8).cropped(to: img.extent)

// the same grade for everyone
let graded = img
  .applyingFilter("CIColorControls", parameters: ["inputSaturation": 0.88, "inputContrast": 1.06, "inputBrightness": -0.01])
  .applyingFilter("CITemperatureAndTint", parameters: ["inputNeutral": CIVector(x: 6500, y: 0), "inputTargetNeutral": CIVector(x: 6700, y: 0)])
let person = graded.applyingFilter("CIBlendWithMask", parameters: [
  "inputBackgroundImage": CIImage(color: .clear).cropped(to: img.extent), "inputMaskImage": mask])

// place: the face the same height and at the same spot on every square
let fb = face.boundingBox
let fx = fb.midX * W, fy = fb.midY * H, fh = fb.height * H
let FOOT: CGFloat = 6                 // the source's last rows are left out (one photo has a grey line there)
var scale = FACE_H / fh
// the body must reach the foot and both sides of the square: if it would not, the photo is enlarged instead of moved
if FACE_CY - (fy - FOOT) * scale > 0 { scale = FACE_CY / (fy - FOOT) }
if W * scale < S { scale = S / W }
let tx = min(0, max(S - W * scale, S / 2 - fx * scale))
let ty = min(-FOOT * scale, FACE_CY - fy * scale)
print("face", Int(fh), "of", Int(H))
let placed = person.transformed(by: CGAffineTransform(scaleX: scale, y: scale).concatenating(CGAffineTransform(translationX: tx, y: ty)))

// the shared background: night blue, a violet light behind the head, a little darker at the foot
let square = CGRect(x: 0, y: 0, width: S, height: S)
let base = CIImage(color: CIColor(red: 0.043, green: 0.063, blue: 0.141)).cropped(to: square)       // #0b1024
let glow = CIFilter.radialGradient()
glow.center = CGPoint(x: S / 2, y: FACE_CY + 20); glow.radius0 = 0; glow.radius1 = Float(S * 0.62)
glow.color0 = CIColor(red: 0.34, green: 0.29, blue: 0.78, alpha: 0.95); glow.color1 = CIColor(red: 0.34, green: 0.29, blue: 0.78, alpha: 0)
let warm = CIFilter.radialGradient()
warm.center = CGPoint(x: S * 0.82, y: S * 0.86); warm.radius0 = 0; warm.radius1 = Float(S * 0.45)
warm.color0 = CIColor(red: 1.0, green: 0.32, blue: 0.45, alpha: 0.22); warm.color1 = CIColor(red: 1.0, green: 0.32, blue: 0.45, alpha: 0)
var bg = glow.outputImage!.cropped(to: square).composited(over: base)
bg = warm.outputImage!.cropped(to: square).composited(over: bg)

let out = placed.composited(over: bg).cropped(to: square)
let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
func write(_ im: CIImage, _ path: String, _ q: CGFloat) throws {
  try ctx.writeJPEGRepresentation(of: im, to: URL(fileURLWithPath: path), colorSpace: cs,
                                  options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: q])
}
try write(out, args[2] + ".jpg", 0.82)
let half = out.applyingFilter("CILanczosScaleTransform", parameters: ["inputScale": 0.5, "inputAspectRatio": 1.0]).cropped(to: CGRect(x: 0, y: 0, width: 400, height: 400))
try write(half, args[2] + "-400.jpg", 0.8)
print("portrait", (args[1] as NSString).lastPathComponent, "scale", String(format: "%.2f", scale))
