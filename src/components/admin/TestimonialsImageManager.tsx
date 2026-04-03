'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, Loader2, AlertCircle, CheckCircle, Trash2, GripVertical, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { TestimonialImage } from '@/types/funnel';

interface TestimonialsImageManagerProps {
  funnelId: string;
  images: TestimonialImage[];
  onImagesChange: (images: TestimonialImage[]) => void;
}

interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}

interface SortableImageItemProps {
  image: TestimonialImage;
  onDelete: (id: string) => void;
  onAltChange: (id: string, alt: string) => void;
  isDeleting: boolean;
}

function SortableImageItem({ image, onDelete, onAltChange, isDeleting }: SortableImageItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: image.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg group"
    >
      {/* Drag Handle */}
      <button
        type="button"
        className="mt-2 p-1 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-5 h-5" />
      </button>

      {/* Image Preview */}
      <div className="relative w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={image.url}
          alt={image.alt || 'Testimonial'}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Image Details */}
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className="text-xs text-gray-500">
              الترتيب: {image.order + 1}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onDelete(image.id)}
            disabled={isDeleting}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="حذف الصورة"
          >
            {isDeleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Alt Text Input */}
        <input
          type="text"
          value={image.alt}
          onChange={(e) => onAltChange(image.id, e.target.value)}
          placeholder="نص بديل للصورة (للوصول)"
          className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
        />
      </div>
    </div>
  );
}

export default function TestimonialsImageManager({
  funnelId,
  images,
  onImagesChange,
}: TestimonialsImageManagerProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // DnD Kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const validateFiles = (fileList: FileList): File[] => {
    const validFiles: File[] = [];
    const maxSize = 5 * 1024 * 1024; // 5MB
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];

    Array.from(fileList).forEach(file => {
      if (!validTypes.includes(file.type)) {
        toast.error(`${file.name}: يجب أن تكون الصورة بصيغة JPEG أو PNG أو WebP`);
        return;
      }
      if (file.size > maxSize) {
        toast.error(`${file.name}: حجم الصورة يجب أن يكون أقل من 5 ميجابايت`);
        return;
      }
      validFiles.push(file);
    });

    return validFiles;
  };

  const uploadFiles = async (filesToUpload: File[]) => {
    if (filesToUpload.length === 0) return;

    setUploading(true);
    setUploadProgress(filesToUpload.map(f => ({
      fileName: f.name,
      progress: 0,
      status: 'uploading' as const,
    })));

    const uploadedImages: TestimonialImage[] = [];
    const errors: string[] = [];

    for (let i = 0; i < filesToUpload.length; i++) {
      const file = filesToUpload[i];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('alt', '');

      try {
        const response = await fetch(`/api/admin/funnels/${funnelId}/testimonials/upload`, {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'فشل في رفع الصورة');
        }

        uploadedImages.push(data.image);

        // Update progress to success
        setUploadProgress(prev => prev.map((p, idx) =>
          idx === i ? { ...p, progress: 100, status: 'success' as const } : p
        ));
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'فشل في الرفع';
        errors.push(`${file.name}: ${errorMsg}`);

        setUploadProgress(prev => prev.map((p, idx) =>
          idx === i ? { ...p, status: 'error' as const, error: errorMsg } : p
        ));
      }
    }

    // Update images list with newly uploaded images
    if (uploadedImages.length > 0) {
      // Combine existing images with newly uploaded ones
      const currentMaxOrder = images.length > 0 ? Math.max(...images.map(img => img.order)) : -1;
      const newImages = uploadedImages.map((img, index) => ({
        ...img,
        order: currentMaxOrder + 1 + index,
      }));
      
      const updatedImages = [...images, ...newImages];
      onImagesChange(updatedImages);
      toast.success(`تم رفع ${uploadedImages.length} صورة بنجاح`);
    }

    // Show errors if any
    if (errors.length > 0) {
      errors.forEach(err => toast.error(err));
    }

    setUploading(false);
    // Clear progress after delay
    setTimeout(() => setUploadProgress([]), 2000);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const validFiles = validateFiles(e.dataTransfer.files);
      uploadFiles(validFiles);
    }
  }, [funnelId]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const validFiles = validateFiles(e.target.files);
      uploadFiles(validFiles);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDelete = async (imageId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الصورة؟')) return;

    setDeletingId(imageId);
    try {
      const response = await fetch(
        `/api/admin/funnels/${funnelId}/testimonials/${imageId}`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'فشل في حذف الصورة');
      }

      // Update images list
      const updatedImages = images.filter(img => img.id !== imageId);
      onImagesChange(updatedImages);
      toast.success('تم حذف الصورة');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'فشل في حذف الصورة');
    } finally {
      setDeletingId(null);
    }
  };

  const handleAltChange = async (imageId: string, newAlt: string) => {
    // Update locally first for immediate feedback
    const updatedImages = images.map(img =>
      img.id === imageId ? { ...img, alt: newAlt } : img
    );
    onImagesChange(updatedImages);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = images.findIndex(img => img.id === active.id);
    const newIndex = images.findIndex(img => img.id === over.id);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    // Reorder images
    const reorderedImages = arrayMove(images, oldIndex, newIndex);

    // Update order field
    const updatedImages = reorderedImages.map((img, index) => ({
      ...img,
      order: index,
    }));

    // Update locally first for immediate feedback
    onImagesChange(updatedImages);

    // Send reorder request to server
    try {
      const response = await fetch(
        `/api/admin/funnels/${funnelId}/testimonials/reorder`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageIds: updatedImages.map(img => img.id),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'فشل في إعادة الترتيب');
      }

      toast.success('تم تحديث الترتيب');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'فشل في إعادة الترتيب');
      // Revert on error
      onImagesChange(images);
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          dragActive
            ? 'border-[#286CAF] bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          id="testimonial-image-upload"
        />

        <div className="flex flex-col items-center gap-3">
          {uploading ? (
            <Loader2 className="w-12 h-12 text-[#286CAF] animate-spin" />
          ) : (
            <ImageIcon className="w-12 h-12 text-gray-400" />
          )}

          <div>
            <label
              htmlFor="testimonial-image-upload"
              className="text-[#286CAF] font-medium cursor-pointer hover:underline"
            >
              اختر صور الشهادات
            </label>
            <span className="text-gray-500"> أو اسحبها هنا</span>
          </div>

          <p className="text-sm text-gray-400">
            JPEG, PNG, WebP • الحد الأقصى: 5 ميجابايت لكل صورة
          </p>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadProgress.length > 0 && (
        <div className="space-y-2">
          {uploadProgress.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                item.status === 'error' ? 'bg-red-50' :
                item.status === 'success' ? 'bg-green-50' : 'bg-gray-50'
              }`}
            >
              {item.status === 'uploading' && (
                <Loader2 className="w-5 h-5 text-[#286CAF] animate-spin flex-shrink-0" />
              )}
              {item.status === 'success' && (
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              )}
              {item.status === 'error' && (
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {item.fileName}
                </p>
                {item.status === 'uploading' && (
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                    <div
                      className="bg-[#286CAF] h-1.5 rounded-full transition-all"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
                {item.error && (
                  <p className="text-xs text-red-500 mt-1">{item.error}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Uploaded Images List with Drag-to-Reorder */}
      {images.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">
            صور الشهادات ({images.length})
          </h4>

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={images.map(img => img.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {images.map((image) => (
                  <SortableImageItem
                    key={image.id}
                    image={image}
                    onDelete={handleDelete}
                    onAltChange={handleAltChange}
                    isDeleting={deletingId === image.id}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      )}

      {/* Empty State */}
      {images.length === 0 && uploadProgress.length === 0 && (
        <p className="text-sm text-gray-500 text-center py-4">
          لم يتم رفع أي صور بعد
        </p>
      )}
    </div>
  );
}
