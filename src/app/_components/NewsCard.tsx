import Image from "next/image";
import { cn, formatDate } from "../_lib/utils";
import { Article } from "../_types/Article";
import { TriangleIcon } from "lucide-react";
import { buildDataURI } from "../_lib/base64decoder";
import Link from "next/link";

type NewsCardProps = React.ComponentProps<'blockquote'> & { article: Article }

export default function NewsCard(props: NewsCardProps) {
  const { className, article, ...otherProps } = props;
  const iconMaxSize = 128;
  return (
    <blockquote
      className={cn(
        "border rounded-lg bg-black/75 p-5 block mx-10 h-[200px]",
        className,
      )}
      {...otherProps}
    >
      <header className="flex gap-5">
        {article.testata && (
          <Image
            className="inline"
            src={article.testata.icona}
            alt={`Icona di ${article.testata.nome}`}
            width={iconMaxSize}
            height={iconMaxSize}
          />
        )}
        <p className={`italic max-w-100 max-h-[${iconMaxSize}px] line-clamp-3 text-ellipsis text-lg`}>
          {article.estratto}
        </p>
      </header>
      <cite className="w-full inline-block text-end mt-auto text-normal">
        <TriangleIcon className="inline scale-75 text-accent" />{" "}
        {article.testata.nome ? (
          <Link href={article.link} className="inline-block after:content-['_↗']">
            {article.testata.nome}
          </Link>
        ) : (
          article.testata.nome
        )}
        , {formatDate(article.data_pubblicazione)}
      </cite>
    </blockquote>
  );
}
