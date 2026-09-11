export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      asset_composition_items: {
        Row: {
          child_asset_id: string;
          child_variant_id: string | null;
          created_at: string;
          id: string;
          is_required: boolean;
          local_overrides: Json;
          parent_asset_id: string;
          parent_variant_id: string | null;
          position: number;
          slot_name: string | null;
          updated_at: string;
        };
        Insert: {
          child_asset_id: string;
          child_variant_id?: string | null;
          created_at?: string;
          id?: string;
          is_required?: boolean;
          local_overrides?: Json;
          parent_asset_id: string;
          parent_variant_id?: string | null;
          position?: number;
          slot_name?: string | null;
          updated_at?: string;
        };
        Update: {
          child_asset_id?: string;
          child_variant_id?: string | null;
          created_at?: string;
          id?: string;
          is_required?: boolean;
          local_overrides?: Json;
          parent_asset_id?: string;
          parent_variant_id?: string | null;
          position?: number;
          slot_name?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "asset_composition_child_asset_fk";
            columns: ["child_asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "asset_composition_child_variant_fk";
            columns: ["child_variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "asset_composition_parent_asset_fk";
            columns: ["parent_asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "asset_composition_parent_variant_fk";
            columns: ["parent_variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      asset_media: {
        Row: {
          alt_text: string | null;
          asset_id: string;
          bucket_id: string;
          byte_size: number | null;
          checksum: string | null;
          created_at: string;
          duration_ms: number | null;
          height: number | null;
          id: string;
          is_primary: boolean;
          kind: string;
          mime_type: string | null;
          object_path: string;
          sort_order: number;
          updated_at: string;
          variant_id: string | null;
          visibility: string;
          width: number | null;
        };
        Insert: {
          alt_text?: string | null;
          asset_id: string;
          bucket_id: string;
          byte_size?: number | null;
          checksum?: string | null;
          created_at?: string;
          duration_ms?: number | null;
          height?: number | null;
          id?: string;
          is_primary?: boolean;
          kind: string;
          mime_type?: string | null;
          object_path: string;
          sort_order?: number;
          updated_at?: string;
          variant_id?: string | null;
          visibility?: string;
          width?: number | null;
        };
        Update: {
          alt_text?: string | null;
          asset_id?: string;
          bucket_id?: string;
          byte_size?: number | null;
          checksum?: string | null;
          created_at?: string;
          duration_ms?: number | null;
          height?: number | null;
          id?: string;
          is_primary?: boolean;
          kind?: string;
          mime_type?: string | null;
          object_path?: string;
          sort_order?: number;
          updated_at?: string;
          variant_id?: string | null;
          visibility?: string;
          width?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "asset_media_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "asset_media_variant_fk";
            columns: ["variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      asset_tags: {
        Row: {
          asset_id: string;
          created_at: string;
          tag_id: string;
        };
        Insert: {
          asset_id: string;
          created_at?: string;
          tag_id: string;
        };
        Update: {
          asset_id?: string;
          created_at?: string;
          tag_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "asset_tags_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "asset_tags_tag_fk";
            columns: ["tag_id"];
            isOneToOne: false;
            referencedRelation: "tags";
            referencedColumns: ["id"];
          },
        ];
      };
      asset_types: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          is_active: boolean;
          key: string;
          name: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          key: string;
          name: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          key?: string;
          name?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      asset_variants: {
        Row: {
          asset_id: string;
          created_at: string;
          default_values: Json;
          description: string | null;
          id: string;
          is_default: boolean;
          name: string;
          revision: number;
          slug: string;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        Insert: {
          asset_id: string;
          created_at?: string;
          default_values?: Json;
          description?: string | null;
          id?: string;
          is_default?: boolean;
          name: string;
          revision?: number;
          slug: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          asset_id?: string;
          created_at?: string;
          default_values?: Json;
          description?: string | null;
          id?: string;
          is_default?: boolean;
          name?: string;
          revision?: number;
          slug?: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "asset_variants_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
        ];
      };
      assets: {
        Row: {
          accessibility_status: string;
          asset_type_id: string;
          attribution_text: string | null;
          created_at: string;
          creator_name: string | null;
          deprecated_at: string | null;
          id: string;
          is_animated: boolean | null;
          is_keyboard_accessible: boolean | null;
          is_mobile_tested: boolean | null;
          is_responsive: boolean | null;
          is_touch_friendly: boolean | null;
          last_reviewed_at: string | null;
          long_description: string | null;
          name: string;
          performance_grade: string | null;
          primary_category_id: string | null;
          published_at: string | null;
          review_status: string;
          reviewer_notes: string | null;
          revision: number;
          short_description: string | null;
          slug: string;
          source_url: string | null;
          status: string;
          supports_dark_mode: boolean | null;
          supports_reduced_motion: boolean | null;
          supports_rtl: boolean | null;
          updated_at: string;
          visibility: string;
        };
        Insert: {
          accessibility_status?: string;
          asset_type_id: string;
          attribution_text?: string | null;
          created_at?: string;
          creator_name?: string | null;
          deprecated_at?: string | null;
          id?: string;
          is_animated?: boolean | null;
          is_keyboard_accessible?: boolean | null;
          is_mobile_tested?: boolean | null;
          is_responsive?: boolean | null;
          is_touch_friendly?: boolean | null;
          last_reviewed_at?: string | null;
          long_description?: string | null;
          name: string;
          performance_grade?: string | null;
          primary_category_id?: string | null;
          published_at?: string | null;
          review_status?: string;
          reviewer_notes?: string | null;
          revision?: number;
          short_description?: string | null;
          slug: string;
          source_url?: string | null;
          status?: string;
          supports_dark_mode?: boolean | null;
          supports_reduced_motion?: boolean | null;
          supports_rtl?: boolean | null;
          updated_at?: string;
          visibility?: string;
        };
        Update: {
          accessibility_status?: string;
          asset_type_id?: string;
          attribution_text?: string | null;
          created_at?: string;
          creator_name?: string | null;
          deprecated_at?: string | null;
          id?: string;
          is_animated?: boolean | null;
          is_keyboard_accessible?: boolean | null;
          is_mobile_tested?: boolean | null;
          is_responsive?: boolean | null;
          is_touch_friendly?: boolean | null;
          last_reviewed_at?: string | null;
          long_description?: string | null;
          name?: string;
          performance_grade?: string | null;
          primary_category_id?: string | null;
          published_at?: string | null;
          review_status?: string;
          reviewer_notes?: string | null;
          revision?: number;
          short_description?: string | null;
          slug?: string;
          source_url?: string | null;
          status?: string;
          supports_dark_mode?: boolean | null;
          supports_reduced_motion?: boolean | null;
          supports_rtl?: boolean | null;
          updated_at?: string;
          visibility?: string;
        };
        Relationships: [
          {
            foreignKeyName: "assets_asset_type_fk";
            columns: ["asset_type_id"];
            isOneToOne: false;
            referencedRelation: "asset_types";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "assets_primary_category_fk";
            columns: ["primary_category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          asset_type_id: string | null;
          created_at: string;
          description: string | null;
          id: string;
          is_active: boolean;
          name: string;
          parent_id: string | null;
          slug: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          asset_type_id?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          name: string;
          parent_id?: string | null;
          slug: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          asset_type_id?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          name?: string;
          parent_id?: string | null;
          slug?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categories_asset_type_fk";
            columns: ["asset_type_id"];
            isOneToOne: false;
            referencedRelation: "asset_types";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "categories_parent_fk";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      collection_items: {
        Row: {
          asset_id: string;
          collection_id: string;
          created_at: string;
          id: string;
          notes: string | null;
          position: number;
          updated_at: string;
          variant_id: string | null;
        };
        Insert: {
          asset_id: string;
          collection_id: string;
          created_at?: string;
          id?: string;
          notes?: string | null;
          position?: number;
          updated_at?: string;
          variant_id?: string | null;
        };
        Update: {
          asset_id?: string;
          collection_id?: string;
          created_at?: string;
          id?: string;
          notes?: string | null;
          position?: number;
          updated_at?: string;
          variant_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "collection_items_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "collection_items_collection_fk";
            columns: ["collection_id"];
            isOneToOne: false;
            referencedRelation: "collections";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "collection_items_variant_fk";
            columns: ["variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      collections: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          is_default: boolean;
          name: string;
          owner_id: string;
          slug: string;
          sort_order: number;
          updated_at: string;
          visibility: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_default?: boolean;
          name: string;
          owner_id: string;
          slug: string;
          sort_order?: number;
          updated_at?: string;
          visibility?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_default?: boolean;
          name?: string;
          owner_id?: string;
          slug?: string;
          sort_order?: number;
          updated_at?: string;
          visibility?: string;
        };
        Relationships: [
          {
            foreignKeyName: "collections_owner_fk";
            columns: ["owner_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      customization_controls: {
        Row: {
          asset_id: string;
          control_type: string;
          created_at: string;
          default_value: Json | null;
          description: string | null;
          group_key: string | null;
          id: string;
          is_active: boolean;
          is_required: boolean;
          key: string;
          label: string;
          max_value: number | null;
          min_value: number | null;
          options: Json | null;
          sort_order: number;
          step_value: number | null;
          unit: string | null;
          updated_at: string;
          validation: Json | null;
          variant_id: string | null;
        };
        Insert: {
          asset_id: string;
          control_type: string;
          created_at?: string;
          default_value?: Json | null;
          description?: string | null;
          group_key?: string | null;
          id?: string;
          is_active?: boolean;
          is_required?: boolean;
          key: string;
          label: string;
          max_value?: number | null;
          min_value?: number | null;
          options?: Json | null;
          sort_order?: number;
          step_value?: number | null;
          unit?: string | null;
          updated_at?: string;
          validation?: Json | null;
          variant_id?: string | null;
        };
        Update: {
          asset_id?: string;
          control_type?: string;
          created_at?: string;
          default_value?: Json | null;
          description?: string | null;
          group_key?: string | null;
          id?: string;
          is_active?: boolean;
          is_required?: boolean;
          key?: string;
          label?: string;
          max_value?: number | null;
          min_value?: number | null;
          options?: Json | null;
          sort_order?: number;
          step_value?: number | null;
          unit?: string | null;
          updated_at?: string;
          validation?: Json | null;
          variant_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "customization_controls_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "customization_controls_variant_fk";
            columns: ["variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      dependencies: {
        Row: {
          created_at: string;
          default_install_command: string | null;
          display_name: string;
          documentation_url: string | null;
          ecosystem: string;
          id: string;
          is_active: boolean;
          metadata: Json;
          package_name: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          default_install_command?: string | null;
          display_name: string;
          documentation_url?: string | null;
          ecosystem: string;
          id?: string;
          is_active?: boolean;
          metadata?: Json;
          package_name: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          default_install_command?: string | null;
          display_name?: string;
          documentation_url?: string | null;
          ecosystem?: string;
          id?: string;
          is_active?: boolean;
          metadata?: Json;
          package_name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      implementation_dependencies: {
        Row: {
          created_at: string;
          dependency_id: string;
          implementation_id: string;
          install_command_override: string | null;
          is_required: boolean;
          notes: string | null;
          sort_order: number;
          version_constraint: string | null;
        };
        Insert: {
          created_at?: string;
          dependency_id: string;
          implementation_id: string;
          install_command_override?: string | null;
          is_required?: boolean;
          notes?: string | null;
          sort_order?: number;
          version_constraint?: string | null;
        };
        Update: {
          created_at?: string;
          dependency_id?: string;
          implementation_id?: string;
          install_command_override?: string | null;
          is_required?: boolean;
          notes?: string | null;
          sort_order?: number;
          version_constraint?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "implementation_dependencies_dependency_fk";
            columns: ["dependency_id"];
            isOneToOne: false;
            referencedRelation: "dependencies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "implementation_dependencies_implementation_fk";
            columns: ["implementation_id"];
            isOneToOne: false;
            referencedRelation: "implementations";
            referencedColumns: ["id"];
          },
        ];
      };
      implementation_targets: {
        Row: {
          created_at: string;
          framework_key: string | null;
          id: string;
          is_active: boolean;
          key: string;
          language: string;
          metadata: Json;
          name: string;
          runtime_key: string | null;
          sort_order: number;
          styling_key: string | null;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          framework_key?: string | null;
          id?: string;
          is_active?: boolean;
          key: string;
          language: string;
          metadata?: Json;
          name: string;
          runtime_key?: string | null;
          sort_order?: number;
          styling_key?: string | null;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          framework_key?: string | null;
          id?: string;
          is_active?: boolean;
          key?: string;
          language?: string;
          metadata?: Json;
          name?: string;
          runtime_key?: string | null;
          sort_order?: number;
          styling_key?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      implementations: {
        Row: {
          asset_id: string;
          changelog_notes: string | null;
          created_at: string;
          filename_hint: string | null;
          framework_version_constraint: string | null;
          id: string;
          implementation_target_id: string;
          install_instructions: string | null;
          language: string;
          revision: number;
          source_code: string;
          status: string;
          title: string;
          updated_at: string;
          usage_example: string | null;
          variant_id: string | null;
          verified_at: string | null;
          verified_by: string | null;
        };
        Insert: {
          asset_id: string;
          changelog_notes?: string | null;
          created_at?: string;
          filename_hint?: string | null;
          framework_version_constraint?: string | null;
          id?: string;
          implementation_target_id: string;
          install_instructions?: string | null;
          language: string;
          revision?: number;
          source_code: string;
          status?: string;
          title: string;
          updated_at?: string;
          usage_example?: string | null;
          variant_id?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
        };
        Update: {
          asset_id?: string;
          changelog_notes?: string | null;
          created_at?: string;
          filename_hint?: string | null;
          framework_version_constraint?: string | null;
          id?: string;
          implementation_target_id?: string;
          install_instructions?: string | null;
          language?: string;
          revision?: number;
          source_code?: string;
          status?: string;
          title?: string;
          updated_at?: string;
          usage_example?: string | null;
          variant_id?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "implementations_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "implementations_target_fk";
            columns: ["implementation_target_id"];
            isOneToOne: false;
            referencedRelation: "implementation_targets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "implementations_variant_fk";
            columns: ["variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      palette_colors: {
        Row: {
          asset_id: string;
          contrast_results: Json | null;
          created_at: string;
          format: string;
          generated_shades: Json | null;
          id: string;
          name: string;
          position: number;
          semantic_role: string | null;
          updated_at: string;
          value: string;
        };
        Insert: {
          asset_id: string;
          contrast_results?: Json | null;
          created_at?: string;
          format?: string;
          generated_shades?: Json | null;
          id?: string;
          name: string;
          position: number;
          semantic_role?: string | null;
          updated_at?: string;
          value: string;
        };
        Update: {
          asset_id?: string;
          contrast_results?: Json | null;
          created_at?: string;
          format?: string;
          generated_shades?: Json | null;
          id?: string;
          name?: string;
          position?: number;
          semantic_role?: string | null;
          updated_at?: string;
          value?: string;
        };
        Relationships: [
          {
            foreignKeyName: "palette_colors_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
        ];
      };
      palette_details: {
        Row: {
          accessibility_summary: Json;
          asset_id: string;
          color_space: string;
          created_at: string;
          generation_method: string | null;
          metadata: Json;
          semantic_tokens: Json;
          updated_at: string;
        };
        Insert: {
          accessibility_summary?: Json;
          asset_id: string;
          color_space?: string;
          created_at?: string;
          generation_method?: string | null;
          metadata?: Json;
          semantic_tokens?: Json;
          updated_at?: string;
        };
        Update: {
          accessibility_summary?: Json;
          asset_id?: string;
          color_space?: string;
          created_at?: string;
          generation_method?: string | null;
          metadata?: Json;
          semantic_tokens?: Json;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "palette_details_asset_fk";
            columns: ["asset_id"];
            isOneToOne: true;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
        ];
      };
      preview_configs: {
        Row: {
          asset_id: string;
          background: string;
          created_at: string;
          default_theme: string;
          id: string;
          is_active: boolean;
          is_primary: boolean;
          playback_mode: string;
          preview_key: string;
          preview_kind: string;
          props: Json;
          sort_order: number;
          trigger: string;
          updated_at: string;
          variant_id: string | null;
          viewport_height: number | null;
          viewport_width: number | null;
        };
        Insert: {
          asset_id: string;
          background?: string;
          created_at?: string;
          default_theme?: string;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          playback_mode?: string;
          preview_key: string;
          preview_kind?: string;
          props?: Json;
          sort_order?: number;
          trigger?: string;
          updated_at?: string;
          variant_id?: string | null;
          viewport_height?: number | null;
          viewport_width?: number | null;
        };
        Update: {
          asset_id?: string;
          background?: string;
          created_at?: string;
          default_theme?: string;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          playback_mode?: string;
          preview_key?: string;
          preview_kind?: string;
          props?: Json;
          sort_order?: number;
          trigger?: string;
          updated_at?: string;
          variant_id?: string | null;
          viewport_height?: number | null;
          viewport_width?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "preview_configs_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "preview_configs_variant_fk";
            columns: ["variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          display_name: string | null;
          id: string;
          preferred_locale: string;
          preferred_theme: string;
          updated_at: string;
          username: string | null;
        };
        Insert: {
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          display_name?: string | null;
          id: string;
          preferred_locale?: string;
          preferred_theme?: string;
          updated_at?: string;
          username?: string | null;
        };
        Update: {
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          display_name?: string | null;
          id?: string;
          preferred_locale?: string;
          preferred_theme?: string;
          updated_at?: string;
          username?: string | null;
        };
        Relationships: [];
      };
      prompt_agents: {
        Row: {
          created_at: string;
          description: string | null;
          display_name: string;
          id: string;
          is_active: boolean;
          key: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          display_name: string;
          id?: string;
          is_active?: boolean;
          key: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          display_name?: string;
          id?: string;
          is_active?: boolean;
          key?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      prompt_templates: {
        Row: {
          allowed_placeholders: string[];
          asset_id: string;
          created_at: string;
          id: string;
          implementation_id: string | null;
          implementation_target_id: string | null;
          locale: string;
          project_context_key: string;
          prompt_agent_id: string;
          required_placeholders: string[];
          revision: number;
          status: string;
          template_text: string;
          title: string;
          updated_at: string;
          variant_id: string | null;
          verified_at: string | null;
        };
        Insert: {
          allowed_placeholders?: string[];
          asset_id: string;
          created_at?: string;
          id?: string;
          implementation_id?: string | null;
          implementation_target_id?: string | null;
          locale?: string;
          project_context_key?: string;
          prompt_agent_id: string;
          required_placeholders?: string[];
          revision?: number;
          status?: string;
          template_text: string;
          title: string;
          updated_at?: string;
          variant_id?: string | null;
          verified_at?: string | null;
        };
        Update: {
          allowed_placeholders?: string[];
          asset_id?: string;
          created_at?: string;
          id?: string;
          implementation_id?: string | null;
          implementation_target_id?: string | null;
          locale?: string;
          project_context_key?: string;
          prompt_agent_id?: string;
          required_placeholders?: string[];
          revision?: number;
          status?: string;
          template_text?: string;
          title?: string;
          updated_at?: string;
          variant_id?: string | null;
          verified_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "prompt_templates_agent_fk";
            columns: ["prompt_agent_id"];
            isOneToOne: false;
            referencedRelation: "prompt_agents";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "prompt_templates_asset_fk";
            columns: ["asset_id"];
            isOneToOne: false;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "prompt_templates_implementation_fk";
            columns: ["implementation_id"];
            isOneToOne: false;
            referencedRelation: "implementations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "prompt_templates_target_fk";
            columns: ["implementation_target_id"];
            isOneToOne: false;
            referencedRelation: "implementation_targets";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "prompt_templates_variant_fk";
            columns: ["variant_id"];
            isOneToOne: false;
            referencedRelation: "asset_variants";
            referencedColumns: ["id"];
          },
        ];
      };
      tags: {
        Row: {
          created_at: string;
          description: string | null;
          display_name: string;
          group_key: string | null;
          id: string;
          is_active: boolean;
          slug: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          display_name: string;
          group_key?: string | null;
          id?: string;
          is_active?: boolean;
          slug: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          display_name?: string;
          group_key?: string | null;
          id?: string;
          is_active?: boolean;
          slug?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      typography_details: {
        Row: {
          arabic_font_family: string | null;
          asset_id: string;
          body_font_family: string;
          body_weights: number[];
          created_at: string;
          font_sources: Json;
          heading_font_family: string;
          heading_weights: number[];
          latin_font_family: string | null;
          letter_spacing: Json;
          line_heights: Json;
          script_overrides: Json;
          type_scale: Json;
          updated_at: string;
        };
        Insert: {
          arabic_font_family?: string | null;
          asset_id: string;
          body_font_family: string;
          body_weights?: number[];
          created_at?: string;
          font_sources?: Json;
          heading_font_family: string;
          heading_weights?: number[];
          latin_font_family?: string | null;
          letter_spacing?: Json;
          line_heights?: Json;
          script_overrides?: Json;
          type_scale?: Json;
          updated_at?: string;
        };
        Update: {
          arabic_font_family?: string | null;
          asset_id?: string;
          body_font_family?: string;
          body_weights?: number[];
          created_at?: string;
          font_sources?: Json;
          heading_font_family?: string;
          heading_weights?: number[];
          latin_font_family?: string | null;
          letter_spacing?: Json;
          line_heights?: Json;
          script_overrides?: Json;
          type_scale?: Json;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "typography_details_asset_fk";
            columns: ["asset_id"];
            isOneToOne: true;
            referencedRelation: "assets";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
