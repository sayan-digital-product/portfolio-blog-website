'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import CharacterCount from '@tiptap/extension-character-count';
import { createLowlight } from 'lowlight';
import { useCallback } from 'react';
import {
  BoldIcon,
  ItalicIcon,
  StrikethroughIcon,
  CodeBracketIcon,
  ListBulletIcon,
  NumberedListIcon,
  ChatBubbleLeftRightIcon,
  LinkIcon,
  PhotoIcon,
  TableCellsIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline';

interface WysiwygEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  className?: string;
}

// Create lowlight instance
const lowlight = createLowlight();

export default function WysiwygEditor({ 
  content, 
  onChange, 
  className = ""
}: WysiwygEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      CharacterCount,
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 hover:text-blue-800 underline',
        },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      CodeBlockLowlight.configure({
        lowlight,
        HTMLAttributes: {
          class: 'bg-gray-100 rounded-lg p-4 font-mono text-sm',
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[400px] p-6',
      },
    },
  });

  const addImage = useCallback(() => {
    const url = window.prompt('Enter image URL:');
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const addLink = useCallback(() => {
    const previousUrl = editor?.getAttributes('link').href;
    const url = window.prompt('Enter link URL:', previousUrl);
    
    if (url === null) {
      return;
    }

    if (url === '') {
      editor?.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const addTable = useCallback(() => {
    editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, [editor]);

  if (!editor) {
    return <div className="animate-pulse bg-gray-200 h-96 rounded-lg"></div>;
  }

  return (
    <div className={`border border-gray-300 rounded-lg overflow-hidden ${className}`}>
      {/* Toolbar */}
      <div className="border-b border-gray-300 bg-gray-50 p-4">
        <div className="flex flex-wrap gap-2">
          {/* Text Formatting */}
          <div className="flex items-center space-x-1 border-r border-gray-300 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('bold') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Bold"
            >
              <BoldIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('italic') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Italic"
            >
              <ItalicIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleStrike().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('strike') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Strikethrough"
            >
              <StrikethroughIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleCode().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('code') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Inline Code"
            >
              <CodeBracketIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Headings */}
          <div className="flex items-center space-x-1 border-r border-gray-300 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              className={`px-3 py-2 rounded text-sm font-medium hover:bg-gray-200 ${
                editor.isActive('heading', { level: 1 }) ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Heading 1"
            >
              H1
            </button>
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              className={`px-3 py-2 rounded text-sm font-medium hover:bg-gray-200 ${
                editor.isActive('heading', { level: 2 }) ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Heading 2"
            >
              H2
            </button>
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
              className={`px-3 py-2 rounded text-sm font-medium hover:bg-gray-200 ${
                editor.isActive('heading', { level: 3 }) ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Heading 3"
            >
              H3
            </button>
          </div>

          {/* Lists */}
          <div className="flex items-center space-x-1 border-r border-gray-300 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('bulletList') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Bullet List"
            >
              <ListBulletIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('orderedList') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Numbered List"
            >
              <NumberedListIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Quote & Code Block */}
          <div className="flex items-center space-x-1 border-r border-gray-300 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('blockquote') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Quote"
            >
              <ChatBubbleLeftRightIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('codeBlock') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Code Block"
            >
              <Bars3Icon className="h-4 w-4" />
            </button>
          </div>

          {/* Media & Links */}
          <div className="flex items-center space-x-1">
            <button
              onClick={addLink}
              className={`p-2 rounded hover:bg-gray-200 ${
                editor.isActive('link') ? 'bg-blue-100 text-blue-600' : ''
              }`}
              title="Add Link"
            >
              <LinkIcon className="h-4 w-4" />
            </button>
            <button
              onClick={addImage}
              className="p-2 rounded hover:bg-gray-200"
              title="Add Image"
            >
              <PhotoIcon className="h-4 w-4" />
            </button>
            <button
              onClick={addTable}
              className="p-2 rounded hover:bg-gray-200"
              title="Add Table"
            >
              <TableCellsIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="bg-white">
        <EditorContent 
          editor={editor} 
          className="min-h-[400px] focus-within:outline-none"
        />
      </div>

      {/* Status Bar */}
      <div className="border-t border-gray-300 bg-gray-50 px-4 py-2">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <span>Words: {editor.storage.characterCount?.words() || 0}</span>
            <span>Characters: {editor.storage.characterCount?.characters() || 0}</span>
          </div>
          <div className="text-xs text-gray-500">
            Tip: Use &quot;/&quot; for quick commands
          </div>
        </div>
      </div>
    </div>
  );
}
