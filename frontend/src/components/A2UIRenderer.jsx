import Card from "./Card";
import KeyValueList from "./KeyValueList";
import StatusBadge from "./StatusBadge";
import Text from "./Text";

const COMPONENTS = {
  Card,
  StatusBadge,
  KeyValueList,
  Text,
};

function renderChildren(children) {
  if (!children) {
    return null;
  }

  return children.map((child, index) => (
    <A2UIRenderer key={`${child.type}-${index}`} node={child} />
  ));
}

export default function A2UIRenderer({ node }) {
  if (!node || typeof node !== "object") {
    return <Text value="No UI node was returned." />;
  }

  const Component = COMPONENTS[node.type];

  if (!Component) {
    return (
      <div className="rounded-3xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
        Unknown component type: {node.type}
      </div>
    );
  }

  return (
    <Component {...(node.props || {})}>
      {renderChildren(node.children)}
    </Component>
  );
}
