// swift tools/team-portraits.swift <in.jpg> <out-prefix> [cutout]
// Makes the team portraits match (2026-12-09/10, the founder: same crop, centred, and the warm cream studio wall of
// Olivér's and David's brand shoot as the one background). On this Mac only, nothing is uploaded:
//  - Apple Vision finds the face; every portrait puts it at the same height, the same size and in the middle;
//  - a photo from the brand shoot (team-src/oliver.jpg, david.jpg) keeps its own cream wall and is only cropped;
//  - with `cutout` (Bálint, shot elsewhere) Vision cuts the person out and puts them on a cream wall made from
//    the shoot's colours, with the same light falling from the upper left, and a grade that brings the photo
//    up to the shoot's brightness and warmth.
// Writes <out-prefix>.jpg (800) and <out-prefix>-400.jpg. The originals are in team-src/.
import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins

let S: CGFloat = 800
let FACE_H: CGFloat = 0.30 * S        // face box height on the square
let FACE_TOP: CGFloat = 0.30          // face centre, as a share of the square from the top
// the shoot's photos are seated half-length shots (laptop, armchair), so they are framed wider than Bálint's chest-up one
let SHOOT_FACE_H: CGFloat = 0.20 * S
let SHOOT_FACE_TOP: CGFloat = 0.26

let args = CommandLine.arguments
guard args.count >= 3, let src = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else {
  print("usage: team-portraits <in.jpg> <out-prefix> [cutout]"); exit(1)
}
let cutout = args.count > 3 && args[3] == "cutout"
let img = src.transformed(by: CGAffineTransform(translationX: -src.extent.minX, y: -src.extent.minY))
let W = img.extent.width, H = img.extent.height

let handler = VNImageRequestHandler(ciImage: img)
let faceReq = VNDetectFaceRectanglesRequest()
let maskReq = VNGenerateForegroundInstanceMaskRequest()
try handler.perform(cutout ? [faceReq, maskReq] : [faceReq])
guard let face = faceReq.results?.max(by: { $0.boundingBox.height < $1.boundingBox.height }) else { print("no face found"); exit(1) }
let fb = face.boundingBox
let fx = fb.midX * W, fy = fb.midY * H, fh = fb.height * H
let square = CGRect(x: 0, y: 0, width: S, height: S)
let FACE_CY = S * (1 - FACE_TOP)

var out: CIImage
if !cutout {
  // the shoot's photo: a wider crop round the face, the face in the middle, so the chair and the laptop show
  let scale = SHOOT_FACE_H / fh
  let tx = S / 2 - fx * scale, ty = S * (1 - SHOOT_FACE_TOP) - fy * scale
  out = img.transformed(by: CGAffineTransform(scaleX: scale, y: scale).concatenating(CGAffineTransform(translationX: tx, y: ty)))
} else {
  guard let found = maskReq.results?.first else { print("no person found"); exit(1) }
  var mask = CIImage(cvPixelBuffer: try found.generateScaledMaskForImage(forInstances: found.allInstances, from: handler))
  mask = mask.applyingFilter("CIMorphologyMinimum", parameters: ["inputRadius": 1.5]).applyingGaussianBlur(sigma: 0.8).cropped(to: img.extent)
  // up to the shoot's light: brighter, a little warmer, softer contrast
  let graded = img
    .applyingFilter("CIExposureAdjust", parameters: ["inputEV": 0.35])
    .applyingFilter("CIHighlightShadowAdjust", parameters: ["inputShadowAmount": 0.35, "inputHighlightAmount": 1.0])
    .applyingFilter("CIColorControls", parameters: ["inputSaturation": 0.95, "inputContrast": 0.97, "inputBrightness": 0.0])
    .applyingFilter("CITemperatureAndTint", parameters: ["inputNeutral": CIVector(x: 6500, y: 0), "inputTargetNeutral": CIVector(x: 6100, y: 0)])
  let person = graded.applyingFilter("CIBlendWithMask", parameters: [
    "inputBackgroundImage": CIImage(color: .clear).cropped(to: img.extent), "inputMaskImage": mask])
  // the body must reach the foot: if it would not at the face size, the photo is enlarged
  let FOOT: CGFloat = 4
  var scale = FACE_H / fh
  if FACE_CY - (fy - FOOT) * scale > 0 { scale = FACE_CY / (fy - FOOT) }
  let tx = S / 2 - fx * scale, ty = min(-FOOT * scale, FACE_CY - fy * scale)
  let place = CGAffineTransform(scaleX: scale, y: scale).concatenating(CGAffineTransform(translationX: tx, y: ty))
  let placed = person.transformed(by: place)
  // the cream wall of the shoot (sampled from its photos): lighter at the upper left, warmer toward the foot
  let wall = CIFilter.linearGradient()
  wall.point0 = CGPoint(x: 0, y: S); wall.point1 = CGPoint(x: S * 0.6, y: 0)
  wall.color0 = CIColor(red: 0.973, green: 0.925, blue: 0.867); wall.color1 = CIColor(red: 0.925, green: 0.855, blue: 0.784)
  let light = CIFilter.radialGradient()
  light.center = CGPoint(x: S * 0.3, y: S * 0.85); light.radius0 = 0; light.radius1 = Float(S * 0.7)
  light.color0 = CIColor(red: 1, green: 0.97, blue: 0.93, alpha: 0.55); light.color1 = CIColor(red: 1, green: 0.97, blue: 0.93, alpha: 0)
  // a faint shadow behind the shoulders, as a person standing at a wall casts
  let shadow = person.transformed(by: place.concatenating(CGAffineTransform(translationX: 18, y: -6)))
    .applyingFilter("CIColorMatrix", parameters: ["inputRVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputGVector": CIVector(x: 0, y: 0, z: 0, w: 0),
                                                  "inputBVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 0.16)])
    .applyingGaussianBlur(sigma: 28)
  var bg = light.outputImage!.cropped(to: square).composited(over: wall.outputImage!.cropped(to: square))
  bg = shadow.cropped(to: square).composited(over: bg)
  out = placed.composited(over: bg)
  print("cutout scale", String(format: "%.2f", scale))
}
out = out.cropped(to: square)

let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
func write(_ im: CIImage, _ path: String, _ q: CGFloat) throws {
  try ctx.writeJPEGRepresentation(of: im, to: URL(fileURLWithPath: path), colorSpace: cs,
                                  options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: q])
}
let full = out.applyingFilter("CIColorControls", parameters: ["inputSaturation": 0.96])   // one finishing grade for all
try write(full, args[2] + ".jpg", 0.84)
let half = full.applyingFilter("CILanczosScaleTransform", parameters: ["inputScale": 0.5, "inputAspectRatio": 1.0]).cropped(to: CGRect(x: 0, y: 0, width: 400, height: 400))
try write(half, args[2] + "-400.jpg", 0.82)
print("portrait", (args[1] as NSString).lastPathComponent, "face", Int(fh), "of", Int(H))
