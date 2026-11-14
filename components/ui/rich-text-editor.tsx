"use client"

import * as React from "react"
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
  RemoveFormatting,
  Undo,
  Redo,
  Code,
  Eye,
} from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

interface RichTextEditorProps {
  value?: string
  onChange?: (html: string) => void
  placeholder?: string
  className?: string
  minHeight?: string
}

export function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Write detailed description here...",
  className,
  minHeight = "240px",
}: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement>(null)
  const [showHtml, setShowHtml] = React.useState(false)
  const [htmlContent, setHtmlContent] = React.useState(value)
  const [isFocused, setIsFocused] = React.useState(false)

  // Keep internal state in sync with external value
  React.useEffect(() => {
    if (editorRef.current && !isFocused) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value
        setHtmlContent(value)
      }
    }
  }, [value, isFocused])

  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML
      setHtmlContent(html)
      onChange?.(html)
    }
  }

  const handleHtmlChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newHtml = e.target.value
    setHtmlContent(newHtml)
    if (editorRef.current) {
      editorRef.current.innerHTML = newHtml
    }
    onChange?.(newHtml)
  }

  const executeCommand = (command: string, arg?: string) => {
    if (showHtml) return
    if (editorRef.current) {
      editorRef.current.focus()
      document.execCommand(command, false, arg)
      handleInput()
    }
  }

  const handleLink = () => {
    if (showHtml) return
    const url = window.prompt("Enter link URL:", "https://")
    if (url) {
      executeCommand("createLink", url)
    }
  }

  return (
    <div
      className={cn(
        "flex flex-col rounded-md border border-input bg-background shadow-xs transition-colors focus-within:border-ring focus-within:ring-1 focus-within:ring-ring",
        className
      )}
    >
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-input bg-muted/30 p-1.5">
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Bold (Ctrl+B)"
          onClick={() => executeCommand("bold")}
        >
          <Bold className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Italic (Ctrl+I)"
          onClick={() => executeCommand("italic")}
        >
          <Italic className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Underline (Ctrl+U)"
          onClick={() => executeCommand("underline")}
        >
          <Underline className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Strikethrough"
          onClick={() => executeCommand("strikeThrough")}
        >
          <Strikethrough className="size-3.5" />
        </Button>

        <div className="mx-1 h-4 w-[1px] bg-border" />

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Heading 2"
          onClick={() => executeCommand("formatBlock", "<h2>")}
        >
          <Heading2 className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Heading 3"
          onClick={() => executeCommand("formatBlock", "<h3>")}
        >
          <Heading3 className="size-3.5" />
        </Button>

        <div className="mx-1 h-4 w-[1px] bg-border" />

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Bullet List"
          onClick={() => executeCommand("insertUnorderedList")}
        >
          <List className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Numbered List"
          onClick={() => executeCommand("insertOrderedList")}
        >
          <ListOrdered className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Blockquote"
          onClick={() => executeCommand("formatBlock", "<blockquote>")}
        >
          <Quote className="size-3.5" />
        </Button>

        <div className="mx-1 h-4 w-[1px] bg-border" />

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Align Left"
          onClick={() => executeCommand("justifyLeft")}
        >
          <AlignLeft className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Align Center"
          onClick={() => executeCommand("justifyCenter")}
        >
          <AlignCenter className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Align Right"
          onClick={() => executeCommand("justifyRight")}
        >
          <AlignRight className="size-3.5" />
        </Button>

        <div className="mx-1 h-4 w-[1px] bg-border" />

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Insert Link"
          onClick={handleLink}
        >
          <LinkIcon className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Horizontal Line"
          onClick={() => executeCommand("insertHorizontalRule")}
        >
          <Minus className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Remove Formatting"
          onClick={() => executeCommand("removeFormat")}
        >
          <RemoveFormatting className="size-3.5" />
        </Button>

        <div className="mx-1 h-4 w-[1px] bg-border" />

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Undo"
          onClick={() => executeCommand("undo")}
        >
          <Undo className="size-3.5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          title="Redo"
          onClick={() => executeCommand("redo")}
        >
          <Redo className="size-3.5" />
        </Button>

        <div className="ml-auto flex items-center gap-1">
          <Button
            type="button"
            variant={showHtml ? "secondary" : "ghost"}
            size="xs"
            className="text-xs h-6 px-2 gap-1"
            onClick={() => setShowHtml(!showHtml)}
            title="Toggle HTML code view"
          >
            {showHtml ? (
              <>
                <Eye className="size-3" /> Visual
              </>
            ) : (
              <>
                <Code className="size-3" /> HTML
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Editor Body */}
      {showHtml ? (
        <textarea
          value={htmlContent}
          onChange={handleHtmlChange}
          placeholder="Enter raw HTML..."
          className="w-full resize-y bg-transparent p-3 font-mono text-xs focus:outline-hidden"
          style={{ minHeight }}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="prose prose-sm dark:prose-invert max-w-none p-3.5 focus:outline-hidden [&_p]:my-1.5 [&_h2]:mt-3 [&_h2]:mb-1.5 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mt-2 [&_h3]:mb-1 [&_h3]:text-base [&_h3]:font-semibold [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/50 [&_blockquote]:pl-3 [&_blockquote]:italic [&_a]:text-primary [&_a]:underline"
          style={{ minHeight }}
          data-placeholder={placeholder}
        />
      )}
    </div>
  )
}

