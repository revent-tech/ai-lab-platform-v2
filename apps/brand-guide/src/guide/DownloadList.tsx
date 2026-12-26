import { Button } from "@repo/ui/components/button";

export type Download = { name: string; text: string; url: string; file: string };

export function DownloadList({ files }: { files: Download[] }) {
  return (
    <ul>
      {files.map(({ name, text, url, file }) => (
        <li
          key={file}
          className="flex items-center justify-between gap-5 border-t border-border py-4 first:border-0"
        >
          <div>
            <b className="font-semibold">{name}</b>
            <p className="text-muted-foreground">{text}</p>
          </div>
          <Button asChild variant="outline" size="sm">
            <a href={url} download={file} aria-label={`Download ${name}`}>
              Download
            </a>
          </Button>
        </li>
      ))}
    </ul>
  );
}
