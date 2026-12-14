// Run from the repository root with Swift on macOS.
import AppKit

let width = 1200
let height = 630
let bitmap = NSBitmapImageRep(
  bitmapDataPlanes: nil, pixelsWide: width, pixelsHigh: height, bitsPerSample: 8,
  samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
  bytesPerRow: 0, bitsPerPixel: 0
)!
let graphics = NSGraphicsContext(bitmapImageRep: bitmap)!
NSGraphicsContext.current = graphics

func color(_ hex: UInt32) -> NSColor {
  NSColor(
    srgbRed: CGFloat((hex >> 16) & 255) / 255,
    green: CGFloat((hex >> 8) & 255) / 255,
    blue: CGFloat(hex & 255) / 255,
    alpha: 1
  )
}

func text(_ string: String, x: CGFloat, top: CGFloat, size: CGFloat, weight: NSFont.Weight, ink: UInt32) {
  let attributes: [NSAttributedString.Key: Any] = [
    .font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color(ink)
  ]
  let label = NSAttributedString(string: string, attributes: attributes)
  label.draw(at: NSPoint(x: x, y: CGFloat(height) - top - label.size().height))
}

func point(_ x: CGFloat, _ y: CGFloat) -> NSPoint {
  NSPoint(x: 716 + x * 0.76, y: 538 - y * 0.76)
}

func contour(_ coordinates: [(CGFloat, CGFloat)], fill: UInt32, stroke: UInt32) {
  let path = NSBezierPath()
  for (index, pair) in coordinates.enumerated() {
    let vertex = point(pair.0, pair.1)
    if index == 0 { path.move(to: vertex) } else { path.line(to: vertex) }
  }
  path.close()
  color(fill).setFill()
  path.fill()
  color(stroke).setStroke()
  path.lineWidth = 2
  path.stroke()
}

color(0x0A0B12).setFill()
NSBezierPath(rect: NSRect(x: 0, y: 0, width: width, height: height)).fill()
color(0x292638).setStroke()
let frame = NSBezierPath(rect: NSRect(x: 32, y: 32, width: width - 64, height: height - 64))
frame.lineWidth = 2
frame.stroke()

// The rings and letter paths are taken from the site's contact monogram.
contour([(160,48), (427,66), (550,194), (524,426), (382,552), (132,522), (48,350), (70,148)],
        fill: 0x151522, stroke: 0xA99BFF)
contour([(197,116), (396,130), (474,218), (456,392), (350,478), (174,454), (112,330), (128,184)],
        fill: 0x0A0B12, stroke: 0x5145A9)
let letters = NSBezierPath()
letters.move(to: point(178,392))
letters.line(to: point(252,196))
letters.line(to: point(324,392))
letters.move(to: point(205,320))
letters.line(to: point(296,320))
letters.move(to: point(356,392))
letters.line(to: point(356,196))
letters.line(to: point(426,196))
letters.curve(to: point(428,286), controlPoint1: point(478,196), controlPoint2: point(488,286))
letters.line(to: point(356,286))
letters.lineWidth = 6
letters.lineJoinStyle = .round
letters.lineCapStyle = .round
color(0xDCD7FF).setStroke()
letters.stroke()

text("Independent technology professional", x: 81, top: 164, size: 26, weight: .medium, ink: 0xA99BFF)
text("Anas Parekh", x: 75, top: 221, size: 103, weight: .heavy, ink: 0xF1F0F5)
text("Native iOS engineering and product systems", x: 81, top: 367, size: 29, weight: .regular, ink: 0xDCD7FF)

let output = URL(fileURLWithPath: "public/social-preview.png")
try bitmap.representation(using: .png, properties: [:])!.write(to: output)
