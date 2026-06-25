type PromptSuggestionsProps = {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
};

export function PromptSuggestions({ suggestions, onSelect }: PromptSuggestionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          onClick={() => onSelect(suggestion)}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-left text-xs text-white/60 transition hover:border-lime/25 hover:text-white"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
