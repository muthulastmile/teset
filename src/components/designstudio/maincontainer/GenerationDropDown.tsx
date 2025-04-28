import { Collapse, CollapseProps } from "antd";

interface GenerationDropDownProps {
  items: CollapseProps["items"];
}

const GenerationDropDown = ({ items }: GenerationDropDownProps) => {
  return (
    <div className="bg-white rounded-lg">
      <Collapse
        items={items}
        ghost
        defaultActiveKey={["1"]}
        className="bg-white shadow-md font-bold"
        style={{ padding: ".15rem !important" }}
      />
    </div>
  );
};

export default GenerationDropDown;
