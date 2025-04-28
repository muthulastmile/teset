import "./FilterOptions.css";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "../ui/dropdown-menu";
import { ProductLibraryFilters } from "@/types/productLibrary";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Language } from "@/store/languageSlice";
import { options, filtersHeader } from "@/components/product-library/constants";
import { ChevronDownIcon } from "@radix-ui/react-icons";

interface FilterOptionsProps {
  filters: ProductLibraryFilters;
  onChange: (filters: ProductLibraryFilters) => void;
}

export function FilterOptions({ filters, onChange }: FilterOptionsProps) {
  const language = useSelector((state: RootState) => state.languageState);
  const handleSelect = (dropdownKey: string, subOption: string) => {
    onChange({
      ...filters,
      [dropdownKey]: subOption === "All" ? [] : [subOption],
    });
  };
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-[#37255b]">
        {filtersHeader[language as Language]}
      </h3>
      {options.map((option) => (
        <div className="filter-side-panel" key={option.key}>
          <div className="side-panel-options">
            <Label>
              <b>{option.key}</b>
            </Label>
            <DropdownMenu>
              <DropdownMenuTrigger className="dropdown-trigger">
                <div className="dropdown-header">
                  {filters[option.dropdownKey].length > 0
                    ? filters[option.dropdownKey]
                    : "All"}
                  <ChevronDownIcon className="ml-2" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="dropdown-content">
                {option[language as Language].dropdownItems.map((subOption) => (
                  <div key={subOption}>
                    <DropdownMenuItem
                      className="dropdown-item"
                      onSelect={() =>
                        handleSelect(option.dropdownKey, subOption)
                      }
                    >
                      {subOption}
                    </DropdownMenuItem>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}
    </div>
  );
}
