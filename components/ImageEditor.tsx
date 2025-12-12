import React, { useState, useRef, useEffect } from 'react';
import { Icon } from './Icons';

interface ImageEditorProps {
  imageSrc: string;
  targetSize: { width: number; height: number }; // e.g., 300x300 or 800x600
  onSave: (base64: string) => void;
  onCancel: () => void;
}

export default function ImageEditor({ imageSrc, targetSize, onSave, onCancel }: ImageEditorProps) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(new Image());

  // Load image
  useEffect(() => {
    imageRef.current.src = imageSrc;
    imageRef.current.onload = () => {
       // Center image initially
       if (containerRef.current) {
          // Reset
          setScale(1);
          setPosition({ x: 0, y: 0 });
       }
       draw();
    };
  }, [imageSrc]);

  useEffect(() => {
    draw();
  }, [scale, position]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageRef.current.complete) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Fill background (optional, for transparent images)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Calculate dimensions
    const img = imageRef.current;
    const cw = canvas.width;
    const ch = canvas.height;
    
    // Draw centered with scale and position offset
    // The canvas represents the "viewport" or the final image size
    
    // We want the image to "cover" the canvas.
    // First, find the ratio to make it fit
    const ratio = Math.max(cw / img.width, ch / img.height);
    const baseWidth = img.width * ratio;
    const baseHeight = img.height * ratio;

    const scaledWidth = baseWidth * scale;
    const scaledHeight = baseHeight * scale;

    const centerX = cw / 2;
    const centerY = ch / 2;

    const x = centerX - (scaledWidth / 2) + position.x;
    const y = centerY - (scaledHeight / 2) + position.y;

    ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleSave = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL('image/jpeg', 0.9);
      onSave(dataUrl);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-darker/90 backdrop-blur-sm p-4">
      <div className="bg-card border border-slate-700 rounded-xl overflow-hidden shadow-2xl max-w-lg w-full flex flex-col">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
          <h3 className="text-white font-bold flex items-center gap-2">
            <Icon name="Crop" className="text-primary" /> 
            Edit Image
          </h3>
          <button onClick={onCancel} className="text-slate-400 hover:text-white"><Icon name="X" /></button>
        </div>

        {/* Editor Area */}
        <div 
          className="relative bg-black/50 overflow-hidden flex items-center justify-center p-4 select-none cursor-move"
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* We use the canvas as the preview AND the export source */}
          <canvas 
            ref={canvasRef}
            width={targetSize.width}
            height={targetSize.height}
            className="border-2 border-primary shadow-lg max-w-full max-h-[50vh] object-contain"
            style={{ 
              width: '100%', 
              maxWidth: targetSize.width + 'px',
              aspectRatio: `${targetSize.width}/${targetSize.height}` 
            }}
          />
          <div className="absolute bottom-4 right-4 bg-black/60 px-3 py-1 rounded-full text-xs text-white pointer-events-none">
             Drag to Move
          </div>
        </div>

        {/* Controls */}
        <div className="p-6 bg-slate-800 space-y-6">
          <div className="space-y-2">
             <div className="flex justify-between text-xs text-slate-400">
               <span>Zoom Level</span>
               <span>{Math.round(scale * 100)}%</span>
             </div>
             <div className="flex items-center gap-3">
               <Icon name="ZoomIn" size={16} className="text-slate-400" />
               <input 
                 type="range" 
                 min="1" 
                 max="3" 
                 step="0.1" 
                 value={scale} 
                 onChange={(e) => setScale(parseFloat(e.target.value))}
                 className="w-full accent-primary h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer"
               />
             </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button onClick={onCancel} className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
              Cancel
            </button>
            <button onClick={handleSave} className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-sky-400 transition-colors shadow-lg shadow-primary/20 flex items-center gap-2">
              <Icon name="Save" size={16} />
              Save & Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}