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
          class: 'text-blue-700 hover:text-blue-900 underline font-medium',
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
          class: 'bg-gray-200 border border-gray-400 rounded-lg p-4 font-mono text-sm text-gray-900',
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[400px] p-6 text-gray-900 prose-headings:text-gray-900 prose-p:text-gray-800 prose-strong:text-gray-900 prose-code:text-gray-800 prose-code:bg-gray-100 prose-blockquote:text-gray-700 prose-blockquote:border-gray-400',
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
    return <div className="animate-pulse bg-gray-300 h-96 rounded-lg border border-gray-400"></div>;
  }

  return (
    <div className={`border border-gray-400 rounded-lg overflow-hidden bg-white ${className}`}>
      {/* Toolbar */}
      <div className="border-b border-gray-400 bg-gray-100 p-4">
        <div className="flex flex-wrap gap-2">
          {/* Text Formatting */}
          <div className="flex items-center space-x-1 border-r border-gray-400 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('bold') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Bold"
            >
              <BoldIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('italic') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Italic"
            >
              <ItalicIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleStrike().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('strike') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Strikethrough"
            >
              <StrikethroughIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleCode().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('code') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Inline Code"
            >
              <CodeBracketIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Headings */}
          <div className="flex items-center space-x-1 border-r border-gray-400 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              className={`px-3 py-2 rounded text-sm font-bold hover:bg-gray-200 text-gray-800 ${
                editor.isActive('heading', { level: 1 }) ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Heading 1"
            >
              H1
            </button>
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              className={`px-3 py-2 rounded text-sm font-bold hover:bg-gray-200 text-gray-800 ${
                editor.isActive('heading', { level: 2 }) ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Heading 2"
            >
              H2
            </button>
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
              className={`px-3 py-2 rounded text-sm font-bold hover:bg-gray-200 text-gray-800 ${
                editor.isActive('heading', { level: 3 }) ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Heading 3"
            >
              H3
            </button>
          </div>

          {/* Lists */}
          <div className="flex items-center space-x-1 border-r border-gray-400 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('bulletList') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Bullet List"
            >
              <ListBulletIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('orderedList') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Numbered List"
            >
              <NumberedListIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Quote & Code Block */}
          <div className="flex items-center space-x-1 border-r border-gray-400 pr-2">
            <button
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('blockquote') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Quote"
            >
              <ChatBubbleLeftRightIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('codeBlock') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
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
              className={`p-2 rounded hover:bg-gray-200 text-gray-800 font-medium ${
                editor.isActive('link') ? 'bg-blue-200 text-blue-800 border border-blue-300' : 'border border-transparent'
              }`}
              title="Add Link"
            >
              <LinkIcon className="h-4 w-4" />
            </button>
            <button
              onClick={addImage}
              className="p-2 rounded hover:bg-gray-200 text-gray-800 font-medium border border-transparent"
              title="Add Image"
            >
              <PhotoIcon className="h-4 w-4" />
            </button>
            <button
              onClick={addTable}
              className="p-2 rounded hover:bg-gray-200 text-gray-800 font-medium border border-transparent"
              title="Add Table"
            >
              <TableCellsIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="bg-white border-t border-gray-200">
        <EditorContent 
          editor={editor} 
          className="min-h-[400px] focus-within:outline-none text-gray-900"
        />
      </div>

      {/* Status Bar */}
      <div className="border-t border-gray-400 bg-gray-100 px-4 py-2">
        <div className="flex items-center justify-between text-sm text-gray-800">
          <div className="flex items-center space-x-4">
            <span className="font-medium">Words: {editor.storage.characterCount?.words() || 0}</span>
            <span className="font-medium">Characters: {editor.storage.characterCount?.characters() || 0}</span>
          </div>
          <div className="text-xs text-gray-600 font-medium">
            Tip: Use &quot;/&quot; for quick commands
          </div>
        </div>
      </div>
    </div>
  );
}
