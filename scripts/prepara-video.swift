// Monta il video di apertura: raddrizza il girato (salvato di lato), unisce le
// scene scelte, toglie l'audio e crea le versioni per computer e telefono.
// Uso:  swift scripts/prepara-video.swift ~/Downloads/REEL_1.mp4
import AVFoundation
import AppKit

// secondi (inizio, fine) delle scene tenute: cambiare qui per un altro montaggio
let scene: [(Double, Double)] = [
    (0.75, 3.10),   // cancello e insegna
    (5.40, 6.60),   // cantina
    (8.65, 11.10),  // pergola tra gli ulivi
    (16.40, 17.85), // tavolo apparecchiato
    (18.15, 20.10), // fiori sul tavolo
    (30.90, 34.30), // veranda
    (44.90, 48.90), // uliveto
]

// sul telefono si vede solo una fascia verticale: dove puntarla in ogni scena
// (0 = bordo sinistro, 0.5 = centro, 1 = bordo destro). Il cancello sta a destra.
let fuochi: [Double] = [0.66, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]

let argomenti = CommandLine.arguments
let sorgente = AVURLAsset(url: URL(fileURLWithPath: argomenti[1]))
let cartella = URL(fileURLWithPath: "public/video")
guard let traccia = sorgente.tracks(withMediaType: .video).first else { fatalError("nessuna traccia video") }

let montaggio = AVMutableComposition()
let unita = montaggio.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)!
var qui = CMTime.zero
for (a, b) in scene {
    let r = CMTimeRange(start: CMTime(seconds: a, preferredTimescale: 600), end: CMTime(seconds: b, preferredTimescale: 600))
    try unita.insertTimeRange(r, of: traccia, at: qui)
    qui = qui + r.duration
}

func esporta(_ nome: String, larghezza: CGFloat, altezza: CGFloat, bit: Int) throws {
    let pref = traccia.preferredTransform
    let g = traccia.naturalSize.applying(pref)
    let (w, h) = (abs(g.width), abs(g.height))          // fotogramma verticale
    let scala = max(larghezza / h, altezza / w)          // dopo la rotazione e' h x w
    // rotazione di 90 gradi in senso antiorario, scala e ritaglio centrale
    let strato = AVMutableVideoCompositionLayerInstruction(assetTrack: unita)
    var inizio = CMTime.zero
    for (i, (a, b)) in scene.enumerated() {
        // il ritaglio non puo' uscire dal fotogramma
        let largo = h * scala
        let tx = min(0, max(larghezza - largo, larghezza / 2 - largo * fuochi[i]))
        let giro = CGAffineTransform(a: 0, b: -scala, c: scala, d: 0, tx: tx,
                                     ty: w * scala + (altezza - w * scala) / 2)
        strato.setTransform(pref.concatenating(giro), at: inizio)
        inizio = inizio + CMTimeRange(start: CMTime(seconds: a, preferredTimescale: 600), end: CMTime(seconds: b, preferredTimescale: 600)).duration
    }
    let istr = AVMutableVideoCompositionInstruction()
    istr.timeRange = CMTimeRange(start: .zero, duration: qui)
    istr.layerInstructions = [strato]
    let vc = AVMutableVideoComposition()
    vc.renderSize = CGSize(width: larghezza, height: altezza)
    vc.frameDuration = CMTime(value: 1, timescale: 25)
    vc.instructions = [istr]
    vc.colorPrimaries = AVVideoColorPrimaries_ITU_R_709_2
    vc.colorTransferFunction = AVVideoTransferFunction_ITU_R_709_2
    vc.colorYCbCrMatrix = AVVideoYCbCrMatrix_ITU_R_709_2

    let lettore = try AVAssetReader(asset: montaggio)
    let uscita = AVAssetReaderVideoCompositionOutput(videoTracks: [unita],
        videoSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
    uscita.videoComposition = vc
    lettore.add(uscita)

    let file = cartella.appendingPathComponent(nome + ".mp4")
    try? FileManager.default.removeItem(at: file)
    let scrittore = try AVAssetWriter(outputURL: file, fileType: .mp4)
    scrittore.shouldOptimizeForNetworkUse = true
    let ingresso = AVAssetWriterInput(mediaType: .video, outputSettings: [
        AVVideoCodecKey: AVVideoCodecType.h264,
        AVVideoWidthKey: Int(larghezza), AVVideoHeightKey: Int(altezza),
        AVVideoColorPropertiesKey: [
            AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
            AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
            AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2],
        AVVideoCompressionPropertiesKey: [
            AVVideoAverageBitRateKey: bit,
            AVVideoMaxKeyFrameIntervalKey: 50,
            AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel],
    ])
    ingresso.expectsMediaDataInRealTime = false
    scrittore.add(ingresso)
    lettore.startReading(); scrittore.startWriting(); scrittore.startSession(atSourceTime: .zero)
    let fatto = DispatchSemaphore(value: 0)
    ingresso.requestMediaDataWhenReady(on: DispatchQueue(label: nome)) {
        while ingresso.isReadyForMoreMediaData {
            if let campione = uscita.copyNextSampleBuffer() { ingresso.append(campione) }
            else { ingresso.markAsFinished(); scrittore.finishWriting { fatto.signal() }; return }
        }
    }
    fatto.wait()
    guard scrittore.status == .completed else { fatalError("\(nome): \(String(describing: scrittore.error))") }

    // primo fotogramma, mostrato mentre il video si carica
    let g2 = AVAssetImageGenerator(asset: AVURLAsset(url: file))
    let img = try g2.copyCGImage(at: CMTime(seconds: 0.1, preferredTimescale: 600), actualTime: nil)
    let jpg = NSBitmapImageRep(cgImage: img).representation(using: .jpeg, properties: [.compressionFactor: 0.8])!
    try jpg.write(to: cartella.appendingPathComponent(nome + "-poster.jpg"))
    print(nome, Int(larghezza), "x", Int(altezza), "durata", CMTimeGetSeconds(qui))
}

if !argomenti.contains("--solo-telefono") { try esporta("hero", larghezza: 1920, altezza: 1080, bit: 5_500_000) }
try esporta("hero-mobile", larghezza: 720, altezza: 1280, bit: 2_600_000)
