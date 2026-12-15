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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      academy_itens: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          position: number
          published: boolean
          restricted: boolean
          section: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          position?: number
          published?: boolean
          restricted?: boolean
          section: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          position?: number
          published?: boolean
          restricted?: boolean
          section?: string
          updated_at?: string
        }
        Relationships: []
      }
      client_files: {
        Row: {
          created_at: string
          file_path: string
          id: string
          project_id: string
          size_bytes: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_path: string
          id?: string
          project_id: string
          size_bytes?: number
          title: string
        }
        Update: {
          created_at?: string
          file_path?: string
          id?: string
          project_id?: string
          size_bytes?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "client_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      client_projects: {
        Row: {
          client_id: string
          created_at: string
          description: string
          due_date: string | null
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          description?: string
          due_date?: string | null
          id?: string
          title: string
        }
        Update: {
          client_id?: string
          created_at?: string
          description?: string
          due_date?: string | null
          id?: string
          title?: string
        }
        Relationships: []
      }
      client_tasks: {
        Row: {
          approved_at: string | null
          created_at: string
          due_date: string | null
          id: string
          notes: string
          position: number
          project_id: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string
          position?: number
          project_id: string
          status?: string
          title: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string
          position?: number
          project_id?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "client_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          company: string
          created_at: string
          email: string
          handled: boolean
          id: string
          message: string
          name: string
          phone: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          company?: string
          created_at?: string
          email: string
          handled?: boolean
          id?: string
          message: string
          name: string
          phone?: string
          subject?: string
        }
        Update: {
          company?: string
          created_at?: string
          email?: string
          handled?: boolean
          id?: string
          message?: string
          name?: string
          phone?: string
          subject?: string
        }
        Relationships: []
      }
      course_lessons: {
        Row: {
          body: string
          created_at: string
          description: string
          duration: string
          id: string
          kind: string
          media_url: string
          position: number
          quiz: NonNullable<Json>
          title: string
          unit_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          kind?: string
          media_url?: string
          position?: number
          quiz?: NonNullable<Json>
          title: string
          unit_id: string
        }
        Update: {
          body?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          kind?: string
          media_url?: string
          position?: number
          quiz?: NonNullable<Json>
          title?: string
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "course_units"
            referencedColumns: ["id"]
          },
        ]
      }
      course_units: {
        Row: {
          activities: NonNullable<Json>
          course_id: string
          created_at: string
          description: string
          duration: string
          id: string
          lesson_count: number
          objectives: NonNullable<Json>
          position: number
          slug: string
          subtitle: string
          title: string
          topics: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          activities?: NonNullable<Json>
          course_id: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          lesson_count?: number
          objectives?: NonNullable<Json>
          position?: number
          slug: string
          subtitle?: string
          title: string
          topics?: NonNullable<Json>
        }
        Update: {
          activities?: NonNullable<Json>
          course_id?: string
          created_at?: string
          description?: string
          duration?: string
          id?: string
          lesson_count?: number
          objectives?: NonNullable<Json>
          position?: number
          slug?: string
          subtitle?: string
          title?: string
          topics?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "course_units_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          accessibility: NonNullable<Json>
          authors: string
          cover_url: string
          created_at: string
          description: string
          hours: number
          id: string
          institution: string
          position: number
          published: boolean
          slug: string
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accessibility?: NonNullable<Json>
          authors?: string
          cover_url?: string
          created_at?: string
          description?: string
          hours?: number
          id?: string
          institution?: string
          position?: number
          published?: boolean
          slug: string
          subtitle?: string
          title: string
          updated_at?: string
        }
        Update: {
          accessibility?: NonNullable<Json>
          authors?: string
          cover_url?: string
          created_at?: string
          description?: string
          hours?: number
          id?: string
          institution?: string
          position?: number
          published?: boolean
          slug?: string
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          course_slug: string
          created_at: string
          id: string
          progress: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_slug: string
          created_at?: string
          id?: string
          progress?: NonNullable<Json>
          user_id: string
        }
        Update: {
          course_slug?: string
          created_at?: string
          id?: string
          progress?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      page_texts: {
        Row: {
          content: NonNullable<Json>
          id: string
          page: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          id?: string
          page: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          id?: string
          page?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      projetos: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          position: number
          published: boolean
          restricted: boolean
          section: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          position?: number
          published?: boolean
          restricted?: boolean
          section: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          position?: number
          published?: boolean
          restricted?: boolean
          section?: string
          updated_at?: string
        }
        Relationships: []
      }
      servicos: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          position: number
          published: boolean
          section: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          position?: number
          published?: boolean
          section: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          position?: number
          published?: boolean
          section?: string
          updated_at?: string
        }
        Relationships: []
      }
      slide_decks: {
        Row: {
          id: string
          slides: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          slides?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slides?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_restricted: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "visitor" | "student" | "instructor" | "client"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "visitor", "student", "instructor", "client"],
    },
  },
} as const
