export default function ExportsPage() {
  const presets = [
    {
      name: 'Odoo sales order',
      type: 'CSV (UTF-8)',
      notes: 'Uses Odoo 19.0 quotation template headers, YYYY-MM-DD dates, and [SKU] Product name.',
    },
    {
      name: 'Accurate Online sales order',
      type: 'XLSX / CSV',
      notes: 'Uses Customer Number, DD/MM/YYYY Order Date, and ITEM : Item Code / Name / Quantity / Unit.',
    },
    {
      name: 'Generic CSV',
      type: 'CSV (UTF-8)',
      notes: 'Clean snake_case columns with formula-injection protection on text cells.',
    },
  ];

  return (
    <div className="max-w-[720px] mx-auto space-y-6">
      <div>
        <h1 className="text-2xl leading-8 font-semibold tracking-[-0.01em] text-[#18181B]">
          Exports
        </h1>
        <p className="text-sm text-[#52525B] mt-1">
          ERP import file presets arrive on Day 11 after order review and approval.
        </p>
      </div>

      <div className="bg-white border border-[#E4E4E7] rounded-lg divide-y divide-[#E4E4E7]">
        {presets.map((preset) => (
          <div key={preset.name} className="px-6 py-4 flex items-start justify-between gap-4">
            <div>
              <div className="font-semibold text-[15px] text-[#18181B]">{preset.name}</div>
              <div className="text-sm text-[#52525B] mt-0.5">{preset.notes}</div>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F4F4F5] text-[#52525B] whitespace-nowrap">
              {preset.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
