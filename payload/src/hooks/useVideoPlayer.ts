import { useCallback, useEffect, useRef, useState } from 'react'

interface UseVideoPlayerOptions {
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
}

export const useVideoPlayer = (options: UseVideoPlayerOptions = {}) => {
  const { autoPlay = false, loop = false, muted = true } = options

  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedData = () => {
      setIsLoaded(true)
      setDuration(video.duration)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime)
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleVolumeChange = () => setVolume(video.volume)
    const handleError = () => setIsError(true)

    // Set initial properties
    video.muted = muted
    video.loop = loop

    // Add event listeners
    video.addEventListener('loadeddata', handleLoadedData)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)
    video.addEventListener('volumechange', handleVolumeChange)
    video.addEventListener('error', handleError)

    if (autoPlay) {
      video.play().catch(console.error)
    }

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
      video.removeEventListener('volumechange', handleVolumeChange)
      video.removeEventListener('error', handleError)
    }
  }, [autoPlay, loop, muted])

  const play = useCallback(() => {
    const video = videoRef.current
    if (video) {
      video.play().catch(console.error)
    }
  }, [])

  const pause = useCallback(() => {
    const video = videoRef.current
    if (video) {
      video.pause()
    }
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, pause, play])

  const seek = useCallback((time: number) => {
    const video = videoRef.current
    if (video) {
      video.currentTime = time
    }
  }, [])

  const setVideoVolume = useCallback((newVolume: number) => {
    const video = videoRef.current
    if (video) {
      video.volume = Math.max(0, Math.min(1, newVolume))
    }
  }, [])

  return {
    videoRef,
    isPlaying,
    currentTime,
    duration,
    volume,
    isLoaded,
    isError,
    play,
    pause,
    togglePlay,
    seek,
    setVolume: setVideoVolume,
  }
}
