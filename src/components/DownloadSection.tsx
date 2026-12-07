import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Download,
  ChevronDown,
  Shield,
  Copy,
  Info,
  TriangleAlert,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  litecoinCoreDownloads,
  electrumLTCDownloads,
  type DownloadInfo,
} from "@/data/wallets";

type NodeType = "full-node" | "light-client";

interface DownloadSectionProps {
  nodeType: NodeType;
}

// Browsers report "MacIntel" on every Mac, so look at the GPU instead:
// Intel Macs have Intel/AMD/NVIDIA graphics. Safari hides the GPU name,
// so Safari on an Intel Mac still gets the Apple Silicon build by default.
const isIntelMac = (): boolean => {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    if (!gl || !info) return false;
    const renderer = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    return /intel|amd|radeon|nvidia/i.test(renderer);
  } catch {
    return false;
  }
};

// Detect user's OS: platform names to try, most specific first
const detectOS = (): string[] => {
  const userAgent = window.navigator.userAgent.toLowerCase();
  const platform = window.navigator.platform.toLowerCase();

  if (platform.includes("mac")) {
    return [
      isIntelMac() ? "macOS (Intel)" : "macOS (Apple Silicon)",
      "macOS",
    ];
  } else if (platform.includes("linux")) {
    // Check if ARM
    if (userAgent.includes("arm") || userAgent.includes("aarch64")) {
      return ["Linux ARM64"];
    }
    return ["Linux 64-bit"];
  } else if (platform.includes("win")) {
    return ["Windows 64-bit"];
  }

  // Default to Windows
  return ["Windows 64-bit"];
};

const DownloadSection = ({ nodeType }: DownloadSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast } = useToast();
  const { t } = useTranslation();

  const allDownloads =
    nodeType === "full-node" ? litecoinCoreDownloads : electrumLTCDownloads;

  const [primaryDownload, setPrimaryDownload] = useState<DownloadInfo>(
    allDownloads[0],
  );
  const [otherDownloads, setOtherDownloads] = useState<DownloadInfo[]>([]);

  useEffect(() => {
    const candidates = detectOS();
    const detected =
      candidates
        .map((name) => allDownloads.find((d) => d.platform === name))
        .find((d) => d !== undefined) ?? allDownloads[0];
    const others = allDownloads.filter((d) => d !== detected);

    setPrimaryDownload(detected);
    setOtherDownloads(others);
  }, [nodeType, allDownloads]);

  const copyChecksum = (checksum: string) => {
    navigator.clipboard.writeText(checksum);
    toast({
      title: t("checksum.copied"),
      description: t("checksum.copiedDesc"),
    });
  };

  const downloadButtonText =
    nodeType === "full-node"
      ? t("download.core", { version: primaryDownload.version })
      : t("download.electrum", { version: primaryDownload.version });

  return (
    <div className="space-y-6">
      {/* Primary Download */}
      <div className="text-center space-y-4">
        {/* The column is as wide as the download button. The notice's
            w-0 + min-w-full keeps its text from widening the column,
            then stretches it to the button's width. */}
        <div className="mx-auto grid w-fit max-w-full gap-6">
          {nodeType === "full-node" && (
            <div
              role="note"
              className="w-0 min-w-full flex items-start gap-2 rounded-lg border border-primary/40 bg-primary/10 p-3 text-start text-sm text-light-grey"
            >
              <TriangleAlert className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
              <p>
                {t("notice.upgrade", { version: primaryDownload.version })}
              </p>
            </div>
          )}
          <a
            href={primaryDownload.url}
            download
            className="inline-block max-w-full"
          >
            <Button
              size="lg"
              className="max-w-full h-auto min-h-11 sm:h-11 whitespace-normal sm:whitespace-nowrap bg-primary hover:bg-primary/90 text-primary-foreground px-5 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold glow-effect transition-all duration-300 hover:scale-105"
            >
              <Download className="me-2 h-5 w-5" />
              {downloadButtonText}
            </Button>
          </a>
        </div>

        <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
          <span>
            {primaryDownload.platform} • {primaryDownload.size}
          </span>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-5 w-5 p-0 text-light-grey/70 hover:text-light-grey hover:bg-navy/50"
              >
                <Info className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 bg-card/95 border-navy">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">{t("checksum.title")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="text-xs break-all bg-navy/50 p-2 rounded flex-1">
                    {primaryDownload.checksum}
                  </code>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => copyChecksum(primaryDownload.checksum)}
                    className="shrink-0"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Other Downloads */}
      <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="w-full text-light-grey hover:bg-navy/50"
          >
            <ChevronDown
              className={`me-2 h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
            />
            {t("download.otherPlatforms")}
          </Button>
        </CollapsibleTrigger>

        <CollapsibleContent className="space-y-4 mt-4">
          {otherDownloads.map((download) => (
            <Card
              key={download.platform}
              className="bg-card/50 border-navy/50 download-card"
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-3 text-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-light-grey text-sm mb-0.5">
                      {download.platform}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {download.filename}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {download.size}
                      </span>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-4 w-4 p-0 text-light-grey/70 hover:text-light-grey hover:bg-navy/50"
                          >
                            <Info className="h-3 w-3" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 bg-card/95 border-navy">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <Shield className="h-4 w-4 text-accent" />
                              <span className="text-sm font-medium">
                                {t("checksum.title")}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <code className="text-xs break-all bg-navy/50 p-2 rounded flex-1">
                                {download.checksum}
                              </code>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => copyChecksum(download.checksum)}
                                className="shrink-0 h-8 w-8"
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  <a href={download.url} download className="shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-light-grey/30 text-light-grey hover:bg-light-grey/10"
                    >
                      <Download className="h-4 w-4 me-1" />
                      {t("download.button")}
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default DownloadSection;
