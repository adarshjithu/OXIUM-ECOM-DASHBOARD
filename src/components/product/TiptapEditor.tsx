import React, { useCallback, useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import TextStyle from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Underline } from '@tiptap/extension-underline';
import { Link } from '@tiptap/extension-link';
import {
  Bold, Italic, Underline as UnderlineIcon,
  List, ListOrdered, Heading1, Heading2, Heading3,
  Image as ImageIcon, Link as LinkIcon, Link2Off,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Quote, Undo, Redo, PaintBucket, Minus
} from 'lucide-react';
import axios from 'axios';
import axiosInstance from '@/api/axiosintercepter';

interface TiptapEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  onImagesChange?: (images: string[]) => void;
  isProductSaved?: boolean;
}

const TiptapEditor: React.FC<TiptapEditorProps> = ({ 
  content, 
  onChange, 
  placeholder = "Enter detailed description",
  onImagesChange,
  isProductSaved = true
}) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [pendingDeletion, setPendingDeletion] = useState<string[]>([]);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        bulletList: {
          HTMLAttributes: {
            class: 'list-disc pl-4',
          },
        },
        orderedList: {
          HTMLAttributes: {
            class: 'list-decimal pl-4',
          },
        },
        listItem: {
          HTMLAttributes: {
            class: 'leading-normal',
          },
        },
      }),
      Image.configure({
        inline: true,
        allowBase64: false,
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      TextStyle,
      Color,
      Underline,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
      // Extract images from content
      const images: string[] = [];
      editor.state.doc.descendants(node => {
        if (node.type.name === 'image' && node.attrs.src) {
          images.push(node.attrs.src);
        }
      });
      setUploadedImages(images);
      if (onImagesChange) onImagesChange(images);
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[150px] p-3',
        placeholder: placeholder,
      },
    },
  });

  // Cleanup unsaved images when component unmounts or product is saved
  useEffect(() => {
    return () => {
      if (!isProductSaved && pendingDeletion.length > 0) {
        cleanupUnsavedImages(pendingDeletion);
      }
    };
  }, [isProductSaved, pendingDeletion]);

const cleanupUnsavedImages = async (imageUrls: string[]) => {
  try {
    await Promise.all(
      imageUrls.map(url => 
        axiosInstance.delete('http://localhost:5000/api/v1/images/delete', {
          headers: {
            'Content-Type': 'application/json',
          },
          data: { url },
        })
      )
    );
    console.log('Cleaned up unsaved images');
  } catch (error) {
    console.error('Error cleaning up images:', error);
    if (axios.isAxiosError(error)) {
      console.error('Axios error details:', error.response?.data);
    }
  }
};

const uploadImageToS3 = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await axiosInstance.post('http://localhost:5000/api/v1/images/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    // Add to pending deletion list if product isn't saved yet
    if (!isProductSaved) {
      setPendingDeletion(prev => [...prev, response.data.url]);
    }
    return response.data.url;
  } catch (error) {
    console.error('Upload error:', error);
    if (axios.isAxiosError(error)) {
      console.error('Upload failed with status:', error.response?.status);
      console.error('Error details:', error.response?.data);
      throw new Error(error.response?.data?.message || 'Upload failed');
    }
    throw error;
  }
};

  const addImage = useCallback(async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && editor) {
        try {
          editor.commands.focus();
          
          // Show loading placeholder
          const placeholderId = `uploading-${Date.now()}`;
          editor.commands.setImage({
            src: '',
            'data-placeholder': placeholderId,
            alt: 'Uploading...',
          });
          
          // Upload the file to S3
          const url = await uploadImageToS3(file);
          
          // Find and replace the placeholder image
          const transaction = editor.state.tr;
          let found = false;
          
          editor.state.doc.descendants((node, pos) => {
            if (node.type.name === 'image' && node.attrs['data-placeholder'] === placeholderId) {
              transaction.setNodeMarkup(pos, undefined, {
                ...node.attrs,
                src: url,
                'data-placeholder': undefined,
              });
              found = true;
              return false; // Stop searching
            }
          });
          
          if (found) {
            editor.view.dispatch(transaction);
          } else {
            // Fallback if placeholder not found
            editor.commands.setImage({ src: url });
          }
        } catch (error) {
          console.error('Image upload failed:', error);
          // Remove the placeholder image
          editor.commands.undo();
        }
      }
    };
    
    input.click();
  }, [editor, isProductSaved]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!editor) return;

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        try {
          editor.commands.focus();
          
          // Show loading placeholder
          const placeholderId = `uploading-${Date.now()}`;
          editor.commands.setImage({
            src: '',
            'data-placeholder': placeholderId,
            alt: 'Uploading...',
          });
          
          // Upload the file to S3
          const url = await uploadImageToS3(file);
          
          // Find and replace the placeholder image
          const transaction = editor.state.tr;
          let found = false;
          
          editor.state.doc.descendants((node, pos) => {
            if (node.type.name === 'image' && node.attrs['data-placeholder'] === placeholderId) {
              transaction.setNodeMarkup(pos, undefined, {
                ...node.attrs,
                src: url,
                'data-placeholder': undefined,
              });
              found = true;
              return false; // Stop searching
            }
          });
          
          if (found) {
            editor.view.dispatch(transaction);
          } else {
            // Fallback if placeholder not found
            editor.commands.setImage({ src: url });
          }
        } catch (error) {
          console.error('Image upload failed:', error);
          // Remove the placeholder image
          editor.commands.undo();
        }
      }
    }
  }, [editor, isProductSaved]);

  const setLink = useCallback(() => {
    const previousUrl = editor?.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    if (url === null) {
      return;
    }

    if (url === '') {
      editor?.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  if (!editor) {
    return <div className="border border-gray-300 rounded-md p-4">Loading editor...</div>;
  }

  return (
    <div 
      className="border border-gray-300 rounded-md"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="border-b border-gray-200 p-2 flex flex-wrap items-center gap-1 bg-gray-50">
        {/* Text style buttons */}
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('bold') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('italic') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('underline') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Underline"
        >
          <UnderlineIcon className="h-4 w-4" />
        </button>

        {/* Headings */}
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('heading', { level: 1 }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Heading 1"
        >
          <Heading1 className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('heading', { level: 2 }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Heading 2"
        >
          <Heading2 className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('heading', { level: 3 }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Heading 3"
        >
          <Heading3 className="h-4 w-4" />
        </button>

        {/* Lists */}
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('bulletList') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('orderedList') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </button>

        {/* Text alignment */}
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'left' }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Align Left"
        >
          <AlignLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'center' }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Align Center"
        >
          <AlignCenter className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'right' }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Align Right"
        >
          <AlignRight className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive({ textAlign: 'justify' }) ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Justify"
        >
          <AlignJustify className="h-4 w-4" />
        </button>

        {/* Blockquote */}
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('blockquote') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Blockquote"
        >
          <Quote className="h-4 w-4" />
        </button>

        {/* Horizontal rule */}
        <button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="p-2 rounded hover:bg-gray-200"
          type="button"
          title="Horizontal Rule"
        >
          <Minus className="h-4 w-4" />
        </button>

        {/* Link */}
        <button
          onClick={setLink}
          className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('link') ? 'bg-gray-200 text-blue-600' : ''}`}
          type="button"
          title="Link"
        >
          <LinkIcon className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().unsetLink().run()}
          className="p-2 rounded hover:bg-gray-200"
          type="button"
          title="Remove Link"
          disabled={!editor.isActive('link')}
        >
          <Link2Off className="h-4 w-4" />
        </button>

        {/* Image */}
        <button
          onClick={addImage}
          className="p-2 rounded hover:bg-gray-200"
          type="button"
          title="Image"
        >
          <ImageIcon className="h-4 w-4" />
        </button>

        {/* Text color */}
        <div className="relative">
          <button
            className={`p-2 rounded hover:bg-gray-200 ${editor.isActive('textStyle') ? 'bg-gray-200 text-blue-600' : ''}`}
            type="button"
            title="Text Color"
          >
            <PaintBucket className="h-4 w-4" />
          </button>
          <input
            type="color"
            onChange={event => editor.chain().focus().setColor(event.target.value).run()}
            value={editor.getAttributes('textStyle').color || '#000000'}
            className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer"
          />
        </div>

        {/* Undo/Redo */}
        <button
          onClick={() => editor.chain().focus().undo().run()}
          className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
          type="button"
          title="Undo"
          disabled={!editor.can().undo()}
        >
          <Undo className="h-4 w-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          className="p-2 rounded hover:bg-gray-200 disabled:opacity-50"
          type="button"
          title="Redo"
          disabled={!editor.can().redo()}
        >
          <Redo className="h-4 w-4" />
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapEditor;