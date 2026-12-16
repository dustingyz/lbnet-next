import parse, {
  DOMNode,
  domToReact,
  Element,
  HTMLReactParserOptions,
  Text,
} from "html-react-parser";
import { codeToHtml } from "shiki";
import { cn } from "@/lib/utils";

// const convNode2Element = (nodeDoc: Node) => {};

export const HighLightCode = async ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => {
  const raw = await codeToHtml(children, {
    lang: "javascript",
    themes: {
      light: "github-light",
      dark: "vitesse-dark",
    },
  });

  const option: HTMLReactParserOptions = {
    replace: (node: DOMNode) => {
      if (node.type === "text") {
        return <>{node.data}</>;
      }
      if (node.type === "script") {
        return <></>;
      }

      // pre, code, spam
      if (node.type === "tag") {
        if (node.name === "pre") {
          //   console.log(2121, node.attribs.class, node.attribs.style);
          const childNodes = node.childNodes.filter(
            (nd) => nd instanceof Element || nd.type === "text",
          );
          return <>{domToReact(childNodes, option)}</>;
        }

        if (node.name === "code") {
          //   console.log("code", node.attribs.style);
          const childNodes = node.childNodes.filter(
            (nd) => nd instanceof Element || nd.type === "text",
          );

          return (
            <code className={cn("hl-code", className)}>
              {domToReact(childNodes, option)}
            </code>
          );
        }

        // highlight for span
        if (node.name === "span") {
          //   console.log(111, node.attribs.style);
          const color = /color:#([A-F0-9]+)/.exec(node.attribs.style || "");
          const colorVarDark = /--shiki-dark:#([A-F0-9]+)/.exec(
            node.attribs.style || "",
          );

          const style: Record<string, string> = {};
          color && (style["--shiki-light"] = `#${color[1]}`);
          colorVarDark && (style["--shiki-dark"] = `#${colorVarDark[1]}`);

          const attr = color ? { style } : {};
          const childNodes = node.childNodes.filter(
            (nd) => nd instanceof Element || nd.type === "text",
          );
          return (
            <span {...attr} className={node.attribs.class}>
              {domToReact(childNodes, option)}
            </span>
          );
        }
      }
      //   return <></>;
    },
  };

  const element = parse(raw, option);

  //   const parser = new DOMParser();
  //   const doc = parser.parseFromString(raw, "text/html");

  //   convNode2Element(doc);

  return <>{element}</>;
};
