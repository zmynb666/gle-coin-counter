"use client"
import { useEffect, useRef, useState, useCallback } from "react";
import Webcam from "react-webcam";
import styled from "styled-components"
import { CoinCounterSummary } from "@/components/CoinCounterSummary/CoinCounterSummary";

const CoinCounterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin: 1rem 0;
`

const CoinCounterContent = styled.div`
  position: relative;
  padding: 1rem;
  margin-bottom: 1rem;
  background-color: #1D1E20;
  border-radius: 4px;
`

const CoinCounterVideoContent = styled.div`
  position: relative;
  line-height: 0;
`

const Canvas = styled.canvas`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`

const ButtonBar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1rem;
  flex-wrap: wrap;
`

const Btn = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`

const PrimaryBtn = styled(Btn)`
  background-color: #4CAF50;
  color: white;
  &:hover { background-color: #43A047; }
`

const SecondaryBtn = styled(Btn)`
  background-color: #424242;
  color: #e0e0e0;
  &:hover { background-color: #616161; }
`

const SaveBtn = styled(Btn)`
  background-color: #FF9800;
  color: white;
  &:hover { background-color: #F57C00; }
`

const ModeSwitch = styled.div`
  display: flex;
  background-color: #333;
  border-radius: 8px;
  overflow: hidden;
`

const ModeBtn = styled.button<{ $active: boolean }>`
  padding: 0.5rem 1.2rem;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  background-color: ${p => p.$active ? '#4CAF50' : 'transparent'};
  color: ${p => p.$active ? 'white' : '#999'};
  transition: all 0.2s;
  &:hover { color: white; }
`

const CapturedImage = styled.img`
  width: 100%;
  max-width: 640px;
  border-radius: 4px;
`

interface CircleData {
    x: number
    y: number
    r: number
}

interface DetectionResult {
    count: number
    circles: CircleData[]
}

// Run Hough Circle detection and optionally draw results on a canvas
const detectCoinsOnSource = (
    cv: any,
    source: HTMLVideoElement | HTMLImageElement,
    width: number,
    height: number,
    drawCtx: CanvasRenderingContext2D | null
): DetectionResult => {
    const offCanvas = document.createElement('canvas')
    offCanvas.width = width
    offCanvas.height = height
    const offCtx = offCanvas.getContext('2d')!
    offCtx.drawImage(source, 0, 0, width, height)

    const src = cv.imread(offCanvas)
    const gray = new cv.Mat()
    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY)

    const blurred = new cv.Mat()
    cv.GaussianBlur(gray, blurred, new cv.Size(9, 9), 2, 2)

    const circlesMat = new cv.Mat()
    cv.HoughCircles(blurred, circlesMat, cv.HOUGH_GRADIENT, 1.2, 40, 100, 30, 20, 100)

    const circles: CircleData[] = []
    for (let i = 0; i < circlesMat.cols; i++) {
        circles.push({
            x: circlesMat.data32F[i * 3],
            y: circlesMat.data32F[i * 3 + 1],
            r: circlesMat.data32F[i * 3 + 2],
        })
    }

    // Draw overlay on display canvas
    if (drawCtx) {
        drawCtx.clearRect(0, 0, width, height)
        drawCtx.drawImage(source, 0, 0, width, height)

        circles.forEach((c, idx) => {
            // Circle outline
            drawCtx.strokeStyle = '#00FF00'
            drawCtx.lineWidth = 2
            drawCtx.beginPath()
            drawCtx.arc(c.x, c.y, c.r, 0, 2 * Math.PI)
            drawCtx.stroke()

            // Center dot
            drawCtx.fillStyle = '#00FF00'
            drawCtx.beginPath()
            drawCtx.arc(c.x, c.y, 3, 0, 2 * Math.PI)
            drawCtx.fill()

            // Number label background circle
            const labelX = c.x + c.r * 0.7
            const labelY = c.y - c.r * 0.7
            drawCtx.fillStyle = '#FF5722'
            drawCtx.beginPath()
            drawCtx.arc(labelX, labelY, 14, 0, 2 * Math.PI)
            drawCtx.fill()

            // Number text
            drawCtx.fillStyle = '#FFFFFF'
            drawCtx.font = 'bold 16px sans-serif'
            drawCtx.textAlign = 'center'
            drawCtx.textBaseline = 'middle'
            drawCtx.fillText(`${idx + 1}`, labelX, labelY)
        })
    }

    src.delete()
    gray.delete()
    blurred.delete()
    circlesMat.delete()

    return { count: circles.length, circles }
}

// Generate a downloadable image with full annotations (for save)
const generateSaveImage = (
    source: HTMLVideoElement | HTMLImageElement,
    width: number,
    height: number,
    circles: CircleData[],
    count: number
): string => {
    const saveCanvas = document.createElement('canvas')
    const footerHeight = 52
    saveCanvas.width = width
    saveCanvas.height = height + footerHeight
    const ctx = saveCanvas.getContext('2d')!

    // White background for footer
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, saveCanvas.width, saveCanvas.height)

    // Draw original image
    ctx.drawImage(source, 0, 0, width, height)

    // Draw circles and numbers
    circles.forEach((c, idx) => {
        // Circle outline
        ctx.strokeStyle = '#00FF00'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(c.x, c.y, c.r, 0, 2 * Math.PI)
        ctx.stroke()

        // Number label
        const labelX = c.x + c.r * 0.7
        const labelY = c.y - c.r * 0.7
        ctx.fillStyle = '#FF5722'
        ctx.beginPath()
        ctx.arc(labelX, labelY, 16, 0, 2 * Math.PI)
        ctx.fill()

        ctx.fillStyle = '#FFFFFF'
        ctx.font = 'bold 18px sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(`${idx + 1}`, labelX, labelY)
    })

    // Footer bar
    ctx.fillStyle = '#1D1E20'
    ctx.fillRect(0, height, width, footerHeight)

    // Result text
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 22px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`共检测到 ${count} 个硬币`, width / 2, height + footerHeight / 2)

    return saveCanvas.toDataURL('image/png')
}

export const CoinCounter = () => {
    const webcamRef = useRef<Webcam>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [mode, setMode] = useState<'live' | 'capture'>('live')
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment')
    const [capturedImage, setCapturedImage] = useState<string | null>(null)
    const [coinCount, setCoinCount] = useState<number>(0)
    const [processed, setProcessed] = useState<boolean>(false)
    const processingRef = useRef(false)
    // Store latest detection result for save
    const lastResultRef = useRef<DetectionResult>({ count: 0, circles: [] })
    const runDetection = useCallback((source: HTMLVideoElement | HTMLImageElement, w: number, h: number, draw: boolean) => {
        if (processingRef.current) return
        processingRef.current = true

        try {
            const cv = (window as any).cv
            if (!cv) return

            const canvas = canvasRef.current
            let drawCtx: CanvasRenderingContext2D | null = null
            if (draw && canvas) {
                canvas.width = w
                canvas.height = h
                drawCtx = canvas.getContext('2d')
            }

            const result = detectCoinsOnSource(cv, source, w, h, drawCtx)
            lastResultRef.current = result
            setCoinCount(result.count)
            if (!processed) setProcessed(true)
        } catch (e) {
            console.error('Detection error:', e)
        }

        processingRef.current = false
    }, [processed])

    // Live mode: continuous detection on video
    useEffect(() => {
        if (mode !== 'live') return
        const interval = setInterval(() => {
            const video = webcamRef.current?.video
            if (!video || video.readyState !== 4) return
            runDetection(video, video.videoWidth, video.videoHeight, true)
        }, 300)
        return () => clearInterval(interval)
    }, [mode, runDetection])

    // Capture mode: take photo
    const handleCapture = useCallback(() => {
        const screenshot = webcamRef.current?.getScreenshot()
        if (screenshot) setCapturedImage(screenshot)
    }, [])

    // When captured image is set, run detection
    useEffect(() => {
        if (!capturedImage || mode !== 'capture') return
        const img = new Image()
        img.onload = () => {
            runDetection(img, img.naturalWidth, img.naturalHeight, true)
        }
        img.src = capturedImage
    }, [capturedImage, mode, runDetection])

    // Retake photo
    const handleRetake = useCallback(() => {
        setCapturedImage(null)
        setCoinCount(0)
        setProcessed(false)
        lastResultRef.current = { count: 0, circles: [] }
    }, [])

    // Toggle camera facing mode
    const handleFlipCamera = useCallback(() => {
        setFacingMode(prev => prev === 'user' ? 'environment' : 'user')
    }, [])

    // Save result as image
    const handleSave = useCallback(() => {
        const { circles, count } = lastResultRef.current
        if (count === 0) return

        if (mode === 'live') {
            const video = webcamRef.current?.video
            if (!video) return
            const dataUrl = generateSaveImage(video, video.videoWidth, video.videoHeight, circles, count)
            downloadImage(dataUrl)
        } else if (mode === 'capture' && capturedImage) {
            const img = new Image()
            img.onload = () => {
                const dataUrl = generateSaveImage(img, img.naturalWidth, img.naturalHeight, circles, count)
                downloadImage(dataUrl)
            }
            img.src = capturedImage
        }
    }, [mode, capturedImage])

    return (
        <CoinCounterContainer>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <ModeSwitch>
                    <ModeBtn $active={mode === 'live'} onClick={() => { setMode('live'); setCapturedImage(null); setProcessed(false) }}>
                        📹 实时检测
                    </ModeBtn>
                    <ModeBtn $active={mode === 'capture'} onClick={() => { setMode('capture'); setCapturedImage(null); setProcessed(false) }}>
                        📷 拍照检测
                    </ModeBtn>
                </ModeSwitch>
            </div>

            <CoinCounterContent>
                <CoinCounterVideoContent>
                    {(mode === 'live' || !capturedImage) && (
                        <Webcam
                            key={facingMode}
                            ref={webcamRef}
                            audio={false}
                            screenshotFormat="image/jpeg"
                            videoConstraints={{ facingMode }}
                            style={{ width: '100%', maxWidth: '640px', borderRadius: '4px' }}
                        />
                    )}

                    {mode === 'live' && <Canvas ref={canvasRef} />}

                    {mode === 'capture' && capturedImage && (
                        <div style={{ position: 'relative', lineHeight: 0 }}>
                            <CapturedImage src={capturedImage} alt="captured" />
                            <Canvas ref={canvasRef} />
                        </div>
                    )}
                </CoinCounterVideoContent>

                {processed && <CoinCounterSummary count={coinCount} />}

                <ButtonBar>
                    {(mode === 'live' || !capturedImage) && (
                        <SecondaryBtn onClick={handleFlipCamera}>
                            🔄 翻转摄像头
                        </SecondaryBtn>
                    )}

                    {mode === 'capture' && !capturedImage && (
                        <PrimaryBtn onClick={handleCapture}>
                            📸 拍照
                        </PrimaryBtn>
                    )}
                    {mode === 'capture' && capturedImage && (
                        <SecondaryBtn onClick={handleRetake}>
                            🔁 重新拍照
                        </SecondaryBtn>
                    )}

                    {/* Save button - shown whenever there are results */}
                    {processed && coinCount > 0 && (
                        <SaveBtn onClick={handleSave}>
                            💾 保存结果
                        </SaveBtn>
                    )}
                </ButtonBar>
            </CoinCounterContent>
        </CoinCounterContainer>
    )
}

// Trigger browser download of a data URL
function downloadImage(dataUrl: string) {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `coin-count-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
}
