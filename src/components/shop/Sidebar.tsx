"use client";

import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";
import { Badge } from "../ui/badge";
import { X } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 bg-white p-6 border-r border-gray-200">
      {/* Keywords section */}
      <div className="mb-6">
        <h3 className="font-medium mb-3">Palabras clave</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="bg-gray-200 text-gray-700">
            Replica <X className="h-3 w-3 ml-1" />
          </Badge>
          <Badge variant="secondary" className="bg-gray-200 text-gray-700">
            Camiseta <X className="h-3 w-3 ml-1" />
          </Badge>
          <Badge variant="secondary" className="bg-gray-200 text-gray-700">
            Trofeo <X className="h-3 w-3 ml-1" />
          </Badge>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="copa-mundial" defaultChecked />
            <label htmlFor="copa-mundial" className="text-sm">Copa Mundial</label>
          </div>
          <p className="text-xs text-gray-500 ml-6">Description</p>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="adidas" defaultChecked />
            <label htmlFor="adidas" className="text-sm">Adidas</label>
          </div>
          <p className="text-xs text-gray-500 ml-6">Description</p>
          
          <div className="flex items-center space-x-2">
            <Checkbox id="nike" />
            <label htmlFor="nike" className="text-sm">Nike</label>
          </div>
          <p className="text-xs text-gray-500 ml-6">Description</p>
        </div>
      </div>

      {/* Price range */}
      <div className="mb-6">
        <h3 className="font-medium mb-3">Rango de precios</h3>
        <div className="px-2">
          <Slider
            defaultValue={[0, 200]}
            max={500}
            step={10}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>$0-200</span>
          </div>
        </div>
      </div>

      {/* Colors */}
      <div className="mb-6">
        <h3 className="font-medium mb-3">Color</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="negro" defaultChecked />
            <label htmlFor="negro" className="text-sm">Negro</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="blanco" />
            <label htmlFor="blanco" className="text-sm">Blanco</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="dorado" />
            <label htmlFor="dorado" className="text-sm">Dorado</label>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-6">
        <h3 className="font-medium mb-3">Tamaño</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="size-m" />
            <label htmlFor="size-m" className="text-sm">M</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="size-l" />
            <label htmlFor="size-l" className="text-sm">L</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="size-xl" />
            <label htmlFor="size-xl" className="text-sm">XL</label>
          </div>
        </div>
      </div>
    </aside>
  );
}