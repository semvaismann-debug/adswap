export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      websites: {
        Row: {
          id: string
          owner_id: string
          url: string
          name: string
          description: string | null
          category: string
          traffic: number | null
          geo: string | null
          logo_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          url: string
          name: string
          description?: string | null
          category?: string
          traffic?: number | null
          geo?: string | null
          logo_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          url?: string
          name?: string
          description?: string | null
          category?: string
          traffic?: number | null
          geo?: string | null
          logo_url?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "websites_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      deals: {
        Row: {
          id: string
          initiator_id: string
          receiver_id: string
          website_from: string
          website_to: string
          status: 'negotiating' | 'agreed' | 'done'
          created_at: string
        }
        Insert: {
          id?: string
          initiator_id: string
          receiver_id: string
          website_from: string
          website_to: string
          status?: 'negotiating' | 'agreed' | 'done'
          created_at?: string
        }
        Update: {
          id?: string
          initiator_id?: string
          receiver_id?: string
          website_from?: string
          website_to?: string
          status?: 'negotiating' | 'agreed' | 'done'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deals_initiator_id_fkey"
            columns: ["initiator_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_website_from_fkey"
            columns: ["website_from"]
            isOneToOne: false
            referencedRelation: "websites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_website_to_fkey"
            columns: ["website_to"]
            isOneToOne: false
            referencedRelation: "websites"
            referencedColumns: ["id"]
          }
        ]
      }
      messages: {
        Row: {
          id: string
          deal_id: string
          sender_id: string
          text: string
          created_at: string
        }
        Insert: {
          id?: string
          deal_id: string
          sender_id: string
          text: string
          created_at?: string
        }
        Update: {
          id?: string
          deal_id?: string
          sender_id?: string
          text?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          message: string
          link: string | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          title: string
          message: string
          link?: string | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          title?: string
          message?: string
          link?: string | null
          is_read?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      reviews: {
        Row: {
          id: string
          deal_id: string
          reviewer_id: string
          target_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          deal_id: string
          reviewer_id: string
          target_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          deal_id?: string
          reviewer_id?: string
          target_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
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
