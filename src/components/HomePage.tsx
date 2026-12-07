import { useTranslation } from "react-i18next";

import SocialLinks from "@/components/SocialLinks";
import DownloadSection from "@/components/DownloadSection";
import coinImage from "@/assets/coin.png";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-8">
      <div className="max-w-2xl mx-auto text-center space-y-6 sm:space-y-8 litecoin-bg rounded-2xl p-5 sm:p-8 border border-light-grey/20">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <img
            src={coinImage}
            alt="Litecoin Logo"
            className="w-12 h-12 sm:w-16 sm:h-16"
          />
          <h1 className="text-3xl sm:text-5xl font-bold text-light-grey">
            Litecoin
          </h1>
        </div>

        <DownloadSection nodeType="full-node" />

        <div className="pt-4">
          <SocialLinks />
        </div>

        <div className="pt-4 border-t border-navy">
          <p className="text-sm text-muted-foreground">
            <a
              href="https://litecoin.com/buy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {t("footer.buy")}
            </a>
            {" • "}
            {t("footer.openSource")}
            {" • "}
            <a
              href="https://litecoin.com/donate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {t("footer.donate")}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
