export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      asset_types: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          key: string
          name: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          key: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          key?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      asset_variants: {
        Row: {
          asset_id: string
          created_at: string
          default_values: Json
          description: string | null
          id: string
          is_default: boolean
          name: string
          revision: number
          slug: string
          sort_order: number
          status: string
          updated_at: string
        }
        Insert: {
          asset_id: string
          created_at?: string
          default_values?: Json
          description?: string | null
          id?: string
          is_default?: boolean
          name: string
          revision?: number
          slug: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          default_values?: Json
          description?: string | null
          id?: string
          is_default?: boolean
          name?: string
          revision?: number
          slug?: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_variants_asset_fk"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
        ]
      }
      assets: {
        Row: {
          accessibility_status: string
          asset_type_id: string
          attribution_text: string | null
          created_at: string
          creator_name: string | null
          deprecated_at: string | null
          id: string
          is_animated: boolean | null
          is_keyboard_accessible: boolean | null
          is_mobile_tested: boolean | null
          is_responsive: boolean | null
          is_touch_friendly: boolean | null
          last_reviewed_at: string | null
          long_description: string | null
          name: string
          performance_grade: string | null
          primary_category_id: string | null
          published_at: string | null
          review_status: string
          reviewer_notes: string | null
          revision: number
          short_description: string | null
          slug: string
          source_url: string | null
          status: string
          supports_dark_mode: boolean | null
          supports_reduced_motion: boolean | null
          supports_rtl: boolean | null
          updated_at: string
          visibility: string
        }
        Insert: {
          accessibility_status?: string
          asset_type_id: string
          attribution_text?: string | null
          created_at?: string
          creator_name?: string | null
          deprecated_at?: string | null
          id?: string
          is_animated?: boolean | null
          is_keyboard_accessible?: boolean | null
          is_mobile_tested?: boolean | null
          is_responsive?: boolean | null
          is_touch_friendly?: boolean | null
          last_reviewed_at?: string | null
          long_description?: string | null
          name: string
          performance_grade?: string | null
          primary_category_id?: string | null
          published_at?: string | null
          review_status?: string
          reviewer_notes?: string | null
          revision?: number
          short_description?: string | null
          slug: string
          source_url?: string | null
          status?: string
          supports_dark_mode?: boolean | null
          supports_reduced_motion?: boolean | null
          supports_rtl?: boolean | null
          updated_at?: string
          visibility?: string
        }
        Update: {
          accessibility_status?: string
          asset_type_id?: string
          attribution_text?: string | null
          created_at?: string
          creator_name?: string | null
          deprecated_at?: string | null
          id?: string
          is_animated?: boolean | null
          is_keyboard_accessible?: boolean | null
          is_mobile_tested?: boolean | null
          is_responsive?: boolean | null
          is_touch_friendly?: boolean | null
          last_reviewed_at?: string | null
          long_description?: string | null
          name?: string
          performance_grade?: string | null
          primary_category_id?: string | null
          published_at?: string | null
          review_status?: string
          reviewer_notes?: string | null
          revision?: number
          short_description?: string | null
          slug?: string
          source_url?: string | null
          status?: string
          supports_dark_mode?: boolean | null
          supports_reduced_motion?: boolean | null
          supports_rtl?: boolean | null
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "assets_asset_type_fk"
            columns: ["asset_type_id"]
            isOneToOne: false
            referencedRelation: "asset_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_primary_category_fk"
            columns: ["primary_category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          asset_type_id: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          parent_id: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          asset_type_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          parent_id?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          asset_type_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_asset_type_fk"
            columns: ["asset_type_id"]
            isOneToOne: false
            referencedRelation: "asset_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "categories_parent_fk"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      // TEMPORARY READ-ONLY SUPPLEMENT: the checked-in generated output predates these catalog
      // tables and this environment cannot reach Supabase to regenerate it. Keep only columns read
      // by src/domain/catalog; replace this block with `supabase gen types` output when available.
      tags: {
        Row: { id: string; slug: string; name: string; description: string | null; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      asset_tags: {
        Row: { asset_id: string; tag_id: string; sort_order: number; created_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      preview_configs: {
        Row: { id: string; asset_id: string; asset_variant_id: string | null; preview_key: string; config: Json; is_primary: boolean; sort_order: number; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      customization_controls: {
        Row: { id: string; asset_id: string; key: string; label: string; control_type: string; default_value: Json; min_value: number | null; max_value: number | null; step_value: number | null; unit: string | null; options: Json; help_text: string | null; sort_order: number; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      implementation_targets: {
        Row: { id: string; key: string; name: string; framework: string | null; language: string; is_active: boolean; sort_order: number; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      implementations: {
        Row: { id: string; asset_id: string; asset_variant_id: string | null; implementation_target_id: string; title: string; source_code: string; usage_example: string | null; filename_hint: string | null; install_instructions: string | null; framework_version_constraint: string | null; status: string; sort_order: number; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      prompt_agents: {
        Row: { id: string; key: string; name: string; description: string | null; is_active: boolean; sort_order: number; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
      prompt_templates: {
        Row: { id: string; asset_id: string; implementation_target_id: string; prompt_agent_id: string; title: string; template_text: string; required_placeholders: Json; status: string; sort_order: number; created_at: string; updated_at: string }
        Insert: never
        Update: never
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
