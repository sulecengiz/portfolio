import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export function ScreenshotLightbox({ screenshots, currentIndex, lang, labels, onClose, onNavigate }) {
    useEffect(() => {
        if (currentIndex === null) return

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % screenshots.length)
            if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + screenshots.length) % screenshots.length)
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [currentIndex, screenshots.length, onClose, onNavigate])

    const current = currentIndex !== null ? screenshots[currentIndex] : null

    return (
        <AnimatePresence>
            {current && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <div
                        className="relative max-w-5xl w-full rounded-2xl bg-white p-3 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={onClose}
                            aria-label={labels.close}
                            className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-800 shadow hover:bg-slate-100"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div className="relative overflow-hidden rounded-xl bg-slate-100">
                            <img
                                src={current.src}
                                alt={current.caption[lang]}
                                className="max-h-[75vh] w-full object-contain"
                            />
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-4 px-2 pb-1">
                            <p className="text-sm font-medium text-slate-700">
                                {currentIndex + 1} / {screenshots.length} — {current.caption[lang]}
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => onNavigate((currentIndex - 1 + screenshots.length) % screenshots.length)}
                                    aria-label={labels.prev}
                                    className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => onNavigate((currentIndex + 1) % screenshots.length)}
                                    aria-label={labels.next}
                                    className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}