import { useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  Bold,
  HelpCircle,
  Italic,
  LinkIcon,
  List,
  ListOrdered,
  Redo2,
  Undo2,
} from "lucide-react";
import { Textarea } from "./ui/textarea";

export default function DescriptionEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [history, setHistory] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const saveHistory = () => {
    setHistory((prev) => [...prev, value]);
    setRedoStack([]);
  };

  const formatSelected = (before: string, after: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = value.slice(selectionStart, selectionEnd);

    const newText =
      value.slice(0, selectionStart) +
      before +
      selected +
      after +
      value.slice(selectionEnd);

    saveHistory();
    onChange(newText);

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
    const lines = value
      .slice(selectionStart, selectionEnd)
      .split("\n")
      .map((line, index) =>
        type === "bullet" ? `• ${line}` : `${index + 1}. ${line}`
      );

    const newText =
      value.slice(0, selectionStart) +
      lines.join("\n") +
      value.slice(selectionEnd);

    saveHistory();
    onChange(newText);
  };

  const insertLink = () => {
    const url = prompt("Enter URL");
    if (!url) return;
    formatSelected("[", `](${url})`);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setRedoStack((prev) => [value, ...prev]);
    setHistory((prev) => prev.slice(0, -1));
    onChange(last);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[0];
    setHistory((prev) => [...prev, value]);
    setRedoStack((prev) => prev.slice(1));
    onChange(next);
  };

  return (
    <div className="space-y-2">
      <div className="border rounded-md">
        <div className="flex items-center gap-2 border-b px-3 py-2 bg-white rounded-t-md">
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
        <Textarea
          ref={textareaRef}
          id="description"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter a description..."
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-t-none min-h-[120px]"
        />
      </div>
    </div>
  );
}
