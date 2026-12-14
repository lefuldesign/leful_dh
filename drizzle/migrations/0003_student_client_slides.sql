ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'client';

CREATE TABLE public.enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  course_slug text NOT NULL,
  progress jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_slug)
);
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY enr_select ON public.enrollments FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY enr_insert ON public.enrollments FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY enr_update ON public.enrollments FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY enr_delete ON public.enrollments FOR DELETE TO authenticated USING (user_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));

CREATE TABLE public.client_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid NOT NULL,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  due_date date,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX client_projects_client_idx ON public.client_projects (client_id, created_at desc);
ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY cp_select ON public.client_projects FOR SELECT TO authenticated USING (client_id = (select auth.uid()) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cp_insert ON public.client_projects FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cp_update ON public.client_projects FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cp_delete ON public.client_projects FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE TABLE public.client_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.client_projects(id) ON DELETE CASCADE,
  title text NOT NULL,
  notes text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'todo' CHECK (status IN ('todo','doing','done')),
  due_date date,
  position int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX client_tasks_project_idx ON public.client_tasks (project_id, position);
ALTER TABLE public.client_tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY ct_select ON public.client_tasks FOR SELECT TO authenticated USING (project_id IN (select id from public.client_projects where client_id = (select auth.uid())) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY ct_insert ON public.client_tasks FOR INSERT TO authenticated WITH CHECK (project_id IN (select id from public.client_projects where client_id = (select auth.uid())) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY ct_update ON public.client_tasks FOR UPDATE TO authenticated USING (project_id IN (select id from public.client_projects where client_id = (select auth.uid())) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY ct_delete ON public.client_tasks FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE TABLE public.slide_decks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT 'Apresentação LeFul',
  slides jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.slide_decks ENABLE ROW LEVEL SECURITY;
CREATE POLICY sd_all ON public.slide_decks FOR ALL TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
INSERT INTO public.slide_decks (title, slides) VALUES ('Apresentação LeFul', '[]'::jsonb);