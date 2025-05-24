{/* Category Filter */}
<div>
  <h2 className="text-gray-600 font-semibold border-b pb-1">Category</h2>
  <RadioGroup className="space-y-2 pt-4" defaultValue="all" onValueChange={handleFilterCategory}>
    {["all", "fullstack", "frontend", "backend"].map((cat) => (
      <Label
        key={cat}
        htmlFor={`category-${cat}`}
        className="flex items-center gap-2 px-3 py-2 rounded border border-gray-200 hover:bg-gray-100 transition cursor-pointer"
      >
        <RadioGroupItem
          value={cat}
          id={`category-${cat}`}
          className="peer hidden"
        />
        <div className="w-4 h-4 rounded-full border-2 border-gray-400 peer-checked:border-gray-800 transition"></div>
        <span className="capitalize text-gray-800">{cat}</span>
      </Label>
    ))}
  </RadioGroup>
</div>
