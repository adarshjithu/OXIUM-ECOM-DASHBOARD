import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Link as LinkIcon,
  HelpCircle,
} from "lucide-react";

export default function DescriptionEditor() {
  const [description, setDescription] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const saveHistory = () => {
    setHistory((prev) => [...prev, description]);
    setRedoStack([]);
  };

  const formatSelected = (before: string, after: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = description.slice(selectionStart, selectionEnd);

    const newText =
      description.slice(0, selectionStart) +
      before +
      selected +
      after +
      description.slice(selectionEnd);

    saveHistory();
    setDescription(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        selectionStart + before.length,
        selectionEnd + before.length
      );
    }, 0);
  };

  const insertList = (type: "bullet" | "numbered") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const lines = description
      .slice(selectionStart, selectionEnd)
      .split("\n")
      .map((line, index) =>
        type === "bullet" ? `• ${line}` : `${index + 1}. ${line}`
      );

    const newText =
      description.slice(0, selectionStart) +
      lines.join("\n") +
      description.slice(selectionEnd);

    saveHistory();
    setDescription(newText);
  };

  const insertLink = () => {
    const url = prompt("Enter URL");
    if (!url) return;
    formatSelected("[", `](${url})`);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setRedoStack((prev) => [description, ...prev]);
    setHistory((prev) => prev.slice(0, -1));
    setDescription(last);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[0];
    setHistory((prev) => [...prev, description]);
    setRedoStack((prev) => prev.slice(1));
    setDescription(next);
  };

  return (
    <div className="space-y-2">
      <div className="border rounded-md">
        {/* Toolbar */}
        <div className="flex items-center gap-2 border-b px-3 py-2 bg-white rounded-md">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => formatSelected("**", "**")}
          >
            <Bold className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => formatSelected("*", "*")}
          >
            <Italic className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => insertList("bullet")}
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => insertList("numbered")}
          >
            <ListOrdered className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={insertLink}>
            <LinkIcon className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => alert("Markdown formatting supported.")}
          >
            <HelpCircle className="w-4 h-4" />
          </Button>
          <div className="ml-auto flex gap-1">
            <Button variant="ghost" size="icon" onClick={handleUndo}>
              <Undo2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleRedo}>
              <Redo2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Text Area */}
        <Textarea
          ref={textareaRef}
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter a description..."
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-md min-h-[120px]"
        />
      </div>
    </div>
  );
}
