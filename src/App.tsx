import { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Code2, 
  FileCode2, 
  Baseline, 
  Copy, 
  Trash2, 
  Wand2,
  Braces,
  Globe,
  Database,
  ArrowRightLeft
} from 'lucide-react'
import { toast } from 'sonner'
import './App.css'

type ToolType = 'json' | 'xml' | 'url' | 'base64'

function App() {
  const [activeTool, setActiveTool] = useState<ToolType>('json')

  // JSON Tool State
  const [jsonInput, setJsonInput] = useState('')
  const [jsonOutput, setJsonOutput] = useState('')
  const [jsonError, setJsonError] = useState('')

  // XML Tool State
  const [xmlInput, setXmlInput] = useState('')
  const [xmlOutput, setXmlOutput] = useState('')
  const [xmlError, setXmlError] = useState('')

  // URL Tool State
  const [urlInput, setUrlInput] = useState('')
  const [urlOutput, setUrlOutput] = useState('')

  // Base64 Tool State
  const [base64Input, setBase64Input] = useState('')
  const [base64Output, setBase64Output] = useState('')
  const [base64Error, setBase64Error] = useState('')

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('已复制到剪贴板')
  }

  const clearAll = (setInput: (s: string) => void, setOutput: (s: string) => void, setError?: (s: string) => void) => {
    setInput('')
    setOutput('')
    if (setError) setError('')
  }

  // JSON Format Functions
  const formatJSON = () => {
    try {
      if (!jsonInput.trim()) {
        setJsonOutput('')
        setJsonError('')
        return
      }
      const parsed = JSON.parse(jsonInput)
      setJsonOutput(JSON.stringify(parsed, null, 2))
      setJsonError('')
      toast.success('JSON 格式化成功')
    } catch (error) {
      setJsonError('无效的 JSON 格式: ' + (error as Error).message)
      setJsonOutput('')
    }
  }

  const compressJSON = () => {
    try {
      if (!jsonInput.trim()) {
        setJsonOutput('')
        setJsonError('')
        return
      }
      const parsed = JSON.parse(jsonInput)
      setJsonOutput(JSON.stringify(parsed))
      setJsonError('')
      toast.success('JSON 压缩成功')
    } catch (error) {
      setJsonError('无效的 JSON 格式: ' + (error as Error).message)
      setJsonOutput('')
    }
  }

  const escapeJSON = () => {
    try {
      if (!jsonInput.trim()) {
        setJsonOutput('')
        setJsonError('')
        return
      }
      const parsed = JSON.parse(jsonInput)
      setJsonOutput(JSON.stringify(JSON.stringify(parsed)))
      setJsonError('')
      toast.success('JSON 转义成功')
    } catch (error) {
      setJsonError('无效的 JSON 格式: ' + (error as Error).message)
      setJsonOutput('')
    }
  }

  const unescapeJSON = () => {
    try {
      if (!jsonInput.trim()) {
        setJsonOutput('')
        setJsonError('')
        return
      }
      const unescaped = JSON.parse(jsonInput)
      setJsonOutput(JSON.stringify(JSON.parse(unescaped), null, 2))
      setJsonError('')
      toast.success('JSON 去转义成功')
    } catch (error) {
      setJsonError('无效的转义 JSON: ' + (error as Error).message)
      setJsonOutput('')
    }
  }

  // XML Format Functions
  const formatXML = () => {
    try {
      if (!xmlInput.trim()) {
        setXmlOutput('')
        setXmlError('')
        return
      }
      const parser = new DOMParser()
      const xmlDoc = parser.parseFromString(xmlInput, 'text/xml')
      
      if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
        throw new Error('XML 解析错误')
      }
      
      const serializer = new XMLSerializer()
      const formatted = formatXmlString(serializer.serializeToString(xmlDoc))
      setXmlOutput(formatted)
      setXmlError('')
      toast.success('XML 格式化成功')
    } catch (error) {
      setXmlError('无效的 XML 格式: ' + (error as Error).message)
      setXmlOutput('')
    }
  }

  const compressXML = () => {
    try {
      if (!xmlInput.trim()) {
        setXmlOutput('')
        setXmlError('')
        return
      }
      const parser = new DOMParser()
      const xmlDoc = parser.parseFromString(xmlInput, 'text/xml')
      
      if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
        throw new Error('XML 解析错误')
      }
      
      const serializer = new XMLSerializer()
      setXmlOutput(serializer.serializeToString(xmlDoc).replace(/>\s+</g, '><').trim())
      setXmlError('')
      toast.success('XML 压缩成功')
    } catch (error) {
      setXmlError('无效的 XML 格式: ' + (error as Error).message)
      setXmlOutput('')
    }
  }

  const formatXmlString = (xml: string): string => {
    let formatted = ''
    let indent = 0
    const tab = '  '
    xml.split(/(>)(<)(\/)/).forEach((node) => {
      if (node.match(/^</)) {
        if (node.match(/^<\//)) {
          indent--
        }
        formatted += new Array(indent + 1).join(tab) + node
        if (node.match(/^<[^\/][^>]*>[^<]*$/)) {
          indent++
        }
      } else if (node.match(/^>/)) {
        formatted += node
      } else if (node) {
        formatted += node.trim()
      }
    })
    return formatted.replace(/></g, '>\n<')
  }

  // URL Functions
  const encodeURL = () => {
    try {
      if (!urlInput.trim()) {
        setUrlOutput('')
        return
      }
      setUrlOutput(encodeURIComponent(urlInput))
      toast.success('URL 编码成功')
    } catch (error) {
      toast.error('URL 编码失败')
    }
  }

  const decodeURL = () => {
    try {
      if (!urlInput.trim()) {
        setUrlOutput('')
        return
      }
      setUrlOutput(decodeURIComponent(urlInput))
      toast.success('URL 解码成功')
    } catch (error) {
      toast.error('无效的 URL 编码')
    }
  }

  const encodeFullURL = () => {
    try {
      if (!urlInput.trim()) {
        setUrlOutput('')
        return
      }
      setUrlOutput(encodeURI(urlInput))
      toast.success('完整 URL 编码成功')
    } catch (error) {
      toast.error('URL 编码失败')
    }
  }

  const decodeFullURL = () => {
    try {
      if (!urlInput.trim()) {
        setUrlOutput('')
        return
      }
      setUrlOutput(decodeURI(urlInput))
      toast.success('完整 URL 解码成功')
    } catch (error) {
      toast.error('无效的 URL 编码')
    }
  }

  // Base64 Functions
  const encodeBase64 = () => {
    try {
      if (!base64Input.trim()) {
        setBase64Output('')
        setBase64Error('')
        return
      }
      setBase64Output(btoa(unescape(encodeURIComponent(base64Input))))
      setBase64Error('')
      toast.success('Base64 编码成功')
    } catch (error) {
      setBase64Error('编码失败: ' + (error as Error).message)
      setBase64Output('')
    }
  }

  const decodeBase64 = () => {
    try {
      if (!base64Input.trim()) {
        setBase64Output('')
        setBase64Error('')
        return
      }
      setBase64Output(decodeURIComponent(escape(atob(base64Input))))
      setBase64Error('')
      toast.success('Base64 解码成功')
    } catch (error) {
      setBase64Error('无效的 Base64 字符串')
      setBase64Output('')
    }
  }

  const tools = [
    { id: 'json' as ToolType, name: 'JSON', icon: Braces, color: 'text-emerald-500', bgColor: 'bg-emerald-500' },
    { id: 'xml' as ToolType, name: 'XML', icon: FileCode2, color: 'text-orange-500', bgColor: 'bg-orange-500' },
    { id: 'url' as ToolType, name: 'URL', icon: Globe, color: 'text-blue-500', bgColor: 'bg-blue-500' },
    { id: 'base64' as ToolType, name: 'Base64', icon: Database, color: 'text-purple-500', bgColor: 'bg-purple-500' },
  ]

  const activeToolInfo = tools.find(t => t.id === activeTool)

  return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 h-14 border-b bg-white dark:bg-slate-900 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            开发者工具箱
          </h1>
        </div>
        <Badge variant="secondary" className="text-xs">
          <Wand2 className="w-3 h-3 mr-1" />
          在线工具
        </Badge>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-16 lg:w-56 flex-shrink-0 border-r bg-white dark:bg-slate-900 flex flex-col">
          <nav className="flex-1 p-2 space-y-1">
            {tools.map((tool) => {
              const Icon = tool.icon
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left transition-all duration-200 ${
                    activeTool === tool.id
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${activeTool === tool.id ? tool.color : ''}`} />
                  <span className="hidden lg:block font-medium text-sm">{tool.name}</span>
                  {activeTool === tool.id && (
                    <div className={`hidden lg:block ml-auto w-1.5 h-1.5 rounded-full ${tool.bgColor}`} />
                  )}
                </button>
              )
            })}
          </nav>
          
          {/* Tips */}
          <div className="p-3 border-t hidden lg:block">
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Baseline className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  数据仅在本地处理，不会上传到服务器
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Tool Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-950">
          {/* Tool Header */}
          <div className="flex-shrink-0 h-12 border-b bg-white dark:bg-slate-900 flex items-center px-4 gap-3">
            {activeToolInfo && (
              <>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-800`}>
                  <activeToolInfo.icon className={`w-4 h-4 ${activeToolInfo.color}`} />
                </div>
                <span className="font-medium text-sm">{activeToolInfo.name} 格式化</span>
              </>
            )}
          </div>

          {/* Editor Area */}
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 p-3 gap-3">
            {/* Input */}
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">输入</label>
                <div className="flex gap-0.5">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => copyToClipboard(
                      activeTool === 'json' ? jsonInput : 
                      activeTool === 'xml' ? xmlInput : 
                      activeTool === 'url' ? urlInput : base64Input
                    )}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-red-500 hover:text-red-600"
                    onClick={() => {
                      if (activeTool === 'json') clearAll(setJsonInput, setJsonOutput, setJsonError)
                      else if (activeTool === 'xml') clearAll(setXmlInput, setXmlOutput, setXmlError)
                      else if (activeTool === 'url') clearAll(setUrlInput, setUrlOutput)
                      else clearAll(setBase64Input, setBase64Output, setBase64Error)
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <Textarea
                placeholder={
                  activeTool === 'json' ? '{"name": "example", "value": 123}' :
                  activeTool === 'xml' ? '<root><item>value</item></root>' :
                  activeTool === 'url' ? 'https://example.com?key=value' :
                  '输入需要编码或解码的字符串'
                }
                value={
                  activeTool === 'json' ? jsonInput :
                  activeTool === 'xml' ? xmlInput :
                  activeTool === 'url' ? urlInput : base64Input
                }
                onChange={(e) => {
                  if (activeTool === 'json') setJsonInput(e.target.value)
                  else if (activeTool === 'xml') setXmlInput(e.target.value)
                  else if (activeTool === 'url') setUrlInput(e.target.value)
                  else setBase64Input(e.target.value)
                }}
                className="flex-1 min-h-0 font-mono text-sm resize-none border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>

            {/* Actions - Horizontal on mobile, Vertical on desktop */}
            <div className="flex lg:flex-col items-center justify-center gap-2 flex-shrink-0">
              <ArrowRightLeft className="w-4 h-4 text-slate-400 hidden lg:block" />
              
              {activeTool === 'json' && (
                <div className="flex lg:flex-col gap-2">
                  <Button onClick={formatJSON} size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-xs h-8">
                    格式化
                  </Button>
                  <Button onClick={compressJSON} size="sm" variant="outline" className="text-xs h-8">
                    压缩
                  </Button>
                  <Button onClick={escapeJSON} size="sm" variant="outline" className="text-xs h-8">
                    转义
                  </Button>
                  <Button onClick={unescapeJSON} size="sm" variant="outline" className="text-xs h-8">
                    去转义
                  </Button>
                </div>
              )}
              
              {activeTool === 'xml' && (
                <div className="flex lg:flex-col gap-2">
                  <Button onClick={formatXML} size="sm" className="bg-orange-600 hover:bg-orange-700 text-xs h-8">
                    格式化
                  </Button>
                  <Button onClick={compressXML} size="sm" variant="outline" className="text-xs h-8">
                    压缩
                  </Button>
                </div>
              )}
              
              {activeTool === 'url' && (
                <div className="flex lg:flex-col gap-2">
                  <Button onClick={encodeURL} size="sm" className="bg-blue-600 hover:bg-blue-700 text-xs h-8">
                    encode
                  </Button>
                  <Button onClick={decodeURL} size="sm" variant="outline" className="text-xs h-8">
                    decode
                  </Button>
                  <Button onClick={encodeFullURL} size="sm" variant="outline" className="text-xs h-8">
                    encodeURI
                  </Button>
                  <Button onClick={decodeFullURL} size="sm" variant="outline" className="text-xs h-8">
                    decodeURI
                  </Button>
                </div>
              )}
              
              {activeTool === 'base64' && (
                <div className="flex lg:flex-col gap-2">
                  <Button onClick={encodeBase64} size="sm" className="bg-purple-600 hover:bg-purple-700 text-xs h-8">
                    编码
                  </Button>
                  <Button onClick={decodeBase64} size="sm" variant="outline" className="text-xs h-8">
                    解码
                  </Button>
                </div>
              )}
            </div>

            {/* Output */}
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">输出</label>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => copyToClipboard(
                    activeTool === 'json' ? jsonOutput :
                    activeTool === 'xml' ? xmlOutput :
                    activeTool === 'url' ? urlOutput : base64Output
                  )}
                  disabled={
                    activeTool === 'json' ? !jsonOutput :
                    activeTool === 'xml' ? !xmlOutput :
                    activeTool === 'url' ? !urlOutput : !base64Output
                  }
                >
                  <Copy className="h-3.5 w-3.5" />
                </Button>
              </div>
              <Textarea
                placeholder="转换结果..."
                value={
                  activeTool === 'json' ? jsonOutput :
                  activeTool === 'xml' ? xmlOutput :
                  activeTool === 'url' ? urlOutput : base64Output
                }
                onChange={(e) => {
                  if (activeTool === 'json') setJsonOutput(e.target.value)
                  else if (activeTool === 'xml') setXmlOutput(e.target.value)
                  else if (activeTool === 'url') setUrlOutput(e.target.value)
                  else setBase64Output(e.target.value)
                }}
                className="flex-1 min-h-0 font-mono text-sm resize-none border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>
          </div>

          {/* Error Message */}
          {(activeTool === 'json' && jsonError) && (
            <div className="flex-shrink-0 px-3 pb-3">
              <div className="p-2 rounded-md bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs">
                {jsonError}
              </div>
            </div>
          )}
          {(activeTool === 'xml' && xmlError) && (
            <div className="flex-shrink-0 px-3 pb-3">
              <div className="p-2 rounded-md bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs">
                {xmlError}
              </div>
            </div>
          )}
          {(activeTool === 'base64' && base64Error) && (
            <div className="flex-shrink-0 px-3 pb-3">
              <div className="p-2 rounded-md bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs">
                {base64Error}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
