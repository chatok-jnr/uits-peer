import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Quill from 'quill'
import 'quill/dist/quill.snow.css'

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
}

const formats = [
  'header',
  'bold',
  'italic',
  'list',
  'bullet',
  'link',
  'image',
]

export default function CreatePost() {
  const [title, setTitle] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState([])
  const [content, setContent] = useState('')
  const [previewHtml, setPreviewHtml] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const editorHostRef = useRef(null)
  const quillRef = useRef(null)
  const latestHtmlRef = useRef('')
  const previewTimerRef = useRef(null)

  useEffect(() => {
    if (!editorHostRef.current || quillRef.current) return

    const quill = new Quill(editorHostRef.current, {
      theme: 'snow',
      modules,
      placeholder: 'Tell your story...',
      formats,
    })

    quill.on('text-change', () => {
      const html = quill.root.innerHTML
      setContent(html)
      latestHtmlRef.current = html

      if (previewTimerRef.current) {
        clearTimeout(previewTimerRef.current)
      }

      previewTimerRef.current = setTimeout(() => {
        setPreviewHtml(html)
      }, 180)
    })

    quillRef.current = quill
  }, [])

  useEffect(() => {
    return () => {
      if (previewTimerRef.current) {
        clearTimeout(previewTimerRef.current)
      }
    }
  }, [])

  const focusEditor = useCallback(() => {
    if (quillRef.current) {
      quillRef.current.focus()
    }
  }, [])

  const addTag = useCallback((rawValue) => {
    const nextTag = rawValue.trim().replace(/^#/, '')
    if (!nextTag) return

    setTags((prev) => {
      const exists = prev.some((tag) => tag.toLowerCase() === nextTag.toLowerCase())
      if (exists) return prev
      return [...prev, nextTag]
    })
  }, [])

  const removeTag = useCallback((tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove))
  }, [])

  const handleTagKeyDown = useCallback((event) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault()
      addTag(tagInput)
      setTagInput('')
    }

    if (event.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1))
    }
  }, [addTag, tagInput, tags.length])

  const handleTagBlur = useCallback(() => {
    if (!tagInput.trim()) return
    addTag(tagInput)
    setTagInput('')
  }, [addTag, tagInput])

  const payloadPreview = useMemo(() => {
    return JSON.stringify(
      {
        title: title || 'Post title',
        content: previewHtml || '<h1>Hello</h1><p>This is a blog post</p>',
        tags,
      },
      null,
      2
    )
  }, [title, previewHtml, tags])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const cleanTitle = title.trim()
    const content = latestHtmlRef.current

    if (!cleanTitle) {
      setMessage('Title is required.')
      return
    }

    // Quill emits <p><br></p> when visually empty.
    if (!content || content === '<p><br></p>') {
      setMessage('Post content is required.')
      return
    }

    setIsSubmitting(true)
    setMessage('')

    const payload = {
      title: cleanTitle,
      content, // HTML string from editor
      tags,
    }

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setMessage('Post submitted successfully.')
      setTitle('')
      setTagInput('')
      setTags([])
      setContent('')
      setPreviewHtml('')
      latestHtmlRef.current = ''
      quillRef.current?.setText('')
      quillRef.current?.focus()
    } catch (error) {
      setMessage(error.message || 'Failed to submit post.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-display font-semibold text-ink-900 dark:text-text-primary mb-2">Write a New Story</h1>
      <p className="text-sm text-ink-600 dark:text-text-secondary mb-6">
        Smooth writing mode. Your post is submitted as HTML in the API request body.
      </p>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-elevated border border-ink-200 dark:border-white/10 rounded-xl p-4 sm:p-6 shadow-sm space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-ink-700 dark:text-text-secondary mb-2">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Title"
            className="w-full rounded-md border border-ink-200 dark:border-white/15 bg-white dark:bg-dark-surface px-3 py-2.5 text-2xl sm:text-3xl leading-tight text-ink-900 dark:text-text-primary font-display focus:outline-none focus:ring-2 focus:ring-brand-200 dark:focus:ring-brandDark/45"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink-700 dark:text-text-secondary mb-2">Content</label>
          <div
            className="rounded-md border border-ink-200 dark:border-white/15 overflow-visible medium-editor-shell"
            onMouseDown={focusEditor}
          >
            <div ref={editorHostRef} />
          </div>
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-ink-700 dark:text-text-secondary mb-2">
            Tags
          </label>
          <div className="rounded-md border border-ink-200 dark:border-white/15 px-3 py-2 bg-white dark:bg-dark-surface">
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-50 dark:bg-brandDark-dim text-brand-700 dark:text-brandDark border border-brand-200 dark:border-brandDark-border px-2.5 py-1 text-xs font-medium"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="text-brand-700/80 dark:text-brandDark/80 hover:text-brand-900 dark:hover:text-brandDark"
                    aria-label={`Remove tag ${tag}`}
                  >
                    ×
                  </button>
                </span>
              ))}

              <input
                id="tags"
                type="text"
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                onKeyDown={handleTagKeyDown}
                onBlur={handleTagBlur}
                placeholder="Type a tag and press Enter"
                className="flex-1 min-w-[220px] py-1 text-sm text-ink-700 dark:text-text-secondary placeholder:text-ink-400 dark:placeholder:text-text-muted bg-transparent focus:outline-none"
              />
            </div>
          </div>
          <p className="mt-1 text-xs text-ink-500 dark:text-text-muted">Press Enter or comma to add a tag.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 rounded-full bg-ink-900 dark:bg-brandDark text-white text-sm font-medium hover:bg-ink-700 dark:hover:bg-brand-500 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Publishing...' : 'Publish'}
          </button>
          <span className="text-xs text-ink-500 dark:text-text-muted">POST /api/posts</span>
        </div>

        {message && (
          <p className="text-sm text-ink-700 dark:text-text-secondary bg-ink-50 dark:bg-dark-surface border border-ink-200 dark:border-white/15 rounded-md px-3 py-2">{message}</p>
        )}
      </form>

      <details className="mt-6 bg-white dark:bg-dark-elevated border border-ink-200 dark:border-white/10 rounded-xl p-5 shadow-sm">
        <summary className="cursor-pointer select-none text-sm font-medium text-ink-700 dark:text-text-secondary">
          Debug preview: generated HTML + request payload
        </summary>

        <div className="mt-4 grid gap-5">
          <div>
            <h2 className="text-base font-display font-semibold text-ink-900 dark:text-text-primary mb-2">HTML Output Example</h2>
            <pre className="text-xs sm:text-sm bg-ink-50 dark:bg-dark-code border border-ink-200 dark:border-brandDark-border rounded-md p-3 overflow-x-auto text-ink-700 dark:text-text-secondary">
              {previewHtml || '<h1>Hello</h1><p>This is a blog post</p>'}
            </pre>
          </div>

          <div>
            <h2 className="text-base font-display font-semibold text-ink-900 dark:text-text-primary mb-2">API Request Payload</h2>
            <pre className="text-xs sm:text-sm bg-ink-50 dark:bg-dark-code border border-ink-200 dark:border-brandDark-border rounded-md p-3 overflow-x-auto text-ink-700 dark:text-text-secondary">
              {payloadPreview}
            </pre>
            <p className="mt-3 text-xs text-ink-600 dark:text-text-muted">
              Security note: sanitize HTML on the backend before storing or rendering it.
            </p>
          </div>
        </div>
      </details>
    </section>
  )
}
