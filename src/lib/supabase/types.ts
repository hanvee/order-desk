export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type LineState = 'matched' | 'unsure' | 'error' | 'ask_customer';
export type MatchLayer = 'exact' | 'mapping' | 'similarity' | 'manual' | 'none';
export type SourceType = 'typed_pdf' | 'scanned_pdf' | 'photo' | 'whatsapp_text';
export type OrderStatus = 'draft' | 'approved';
export type ImportStatus =
  | 'validating'
  | 'saving'
  | 'embedding'
  | 'ready'
  | 'ready_text_only'
  | 'failed';

export interface Database {
  public: {
    Tables: {
      catalogue_imports: {
        Row: {
          id: string;
          session_id: string;
          mode: 'sample' | 'live';
          file_name: string;
          file_type: 'csv' | 'xlsx';
          sheet_name: string | null;
          header_row: number;
          column_map: Json;
          number_format: 'id' | 'en';
          row_count: number;
          error_count: number;
          errors: Json;
          embedded_count: number;
          status: ImportStatus;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['catalogue_imports']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['catalogue_imports']['Insert']>;
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          import_id: string | null;
          session_id: string | null;
          sku: string;
          name: string;
          sell_unit: string;
          pack_size: number | null;
          pack_note: string | null;
          price_idr: number;
          search_text: string;
          embedding: number[] | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
        Relationships: [];
      };
      customers: {
        Row: {
          id: string;
          session_id: string;
          customer_key: string;
          display_name: string;
          erp_customer_ref: string | null;
          whatsapp_number: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['customers']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['customers']['Insert']>;
        Relationships: [];
      };
      customer_item_mappings: {
        Row: {
          id: string;
          session_id: string;
          customer_key: string;
          customer_text_norm: string;
          customer_unit: string;
          product_id: string;
          unit_factor: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['customer_item_mappings']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['customer_item_mappings']['Insert']>;
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          mode: 'sample' | 'live';
          session_id: string;
          import_id: string | null;
          ip_hash: string | null;
          source_type: SourceType;
          source_label: string | null;
          customer_key: string;
          customer_name: string;
          po_number: string | null;
          po_date: string | null;
          printed_total: number | null;
          computed_total: number | null;
          notes: string | null;
          status: OrderStatus;
          approved_at: string | null;
          confirmation_lang: 'id' | 'en';
          raw_extraction: Json;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['orders']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['orders']['Insert']>;
        Relationships: [];
      };
      order_lines: {
        Row: {
          id: string;
          order_id: string;
          line_no: number;
          raw_code: string | null;
          raw_item_text: string;
          raw_qty: string | null;
          raw_unit: string | null;
          raw_unit_price: string | null;
          raw_line_total: string | null;
          qty: number | null;
          unit: string | null;
          unit_price: number | null;
          line_total: number | null;
          product_id: string | null;
          match_layer: MatchLayer;
          match_score: number | null;
          state: LineState;
          reasons: string[];
          source_page: number | null;
          source_box: number[] | null;
          approved: boolean;
          follow_up: boolean;
          follow_up_note: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['order_lines']['Row'], 'id' | 'created_at'> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['order_lines']['Insert']>;
        Relationships: [];
      };
      business_settings: {
        Row: {
          id: string;
          session_id: string;
          business_name: string;
          business_city: string | null;
          business_address: string | null;
          logo_url: string | null;
          brand_color: string;
          default_template: 'confirmation' | 'invoice_clean' | 'invoice_compact';
          show_sku: boolean;
          show_unit: boolean;
          show_tax_note: boolean;
          show_signature: boolean;
          tax_note: string;
          footer_note: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['business_settings']['Row'], 'id' | 'created_at' | 'updated_at'> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['business_settings']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type ProductRecord = Database['public']['Tables']['products']['Row'];
export type OrderRecord = Database['public']['Tables']['orders']['Row'];
export type OrderLineRecord = Database['public']['Tables']['order_lines']['Row'];
export type BusinessSettingsRecord = Database['public']['Tables']['business_settings']['Row'];
