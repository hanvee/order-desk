export default function ExportsPage() {
  const presets = [
    {
      name: 'Odoo sales order',
      type: 'CSV (UTF-8)',
      notes:
        'Uses Odoo 19.0 quotation template headers, YYYY-MM-DD dates, and [SKU] Product name.',
    },
    {
      name: 'Accurate Online sales order',
      type: 'XLSX / CSV',
      notes:
        'Uses Customer Number, DD/MM/YYYY Order Date, and ITEM : Item Code / Name / Quantity / Unit.',
    },
    {
      name: 'Generic CSV',
      type: 'CSV (UTF-8)',
      notes:
        'Clean snake_case columns with formula-injection protection on text cells.',
    },
  ];

  return (
    <div className="lst">
      <div className="ph">
        <div>
          <h1>Exports</h1>
          <div className="meta">
            ERP import file presets arrive on Day 11 after order review and approval.
          </div>
        </div>
      </div>

      <div className="card">
        {presets.map((preset, index) => (
          <div
            key={preset.name}
            className="file-row"
            style={index === 0 ? { borderTop: 0 } : undefined}
          >
            <div>
              <div className="b">{preset.name}</div>
              <div className="s14 t2" style={{ marginTop: 2 }}>
                {preset.notes}
              </div>
            </div>
            <span className="tag">{preset.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
