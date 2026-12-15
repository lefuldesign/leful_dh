
CREATE TABLE public.courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  cover_url text NOT NULL DEFAULT '',
  hours integer NOT NULL DEFAULT 0,
  authors text NOT NULL DEFAULT '',
  institution text NOT NULL DEFAULT '',
  accessibility jsonb NOT NULL DEFAULT '[]'::jsonb,
  published boolean NOT NULL DEFAULT false,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.course_units (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  slug text NOT NULL,
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  duration text NOT NULL DEFAULT '',
  lesson_count integer NOT NULL DEFAULT 0,
  topics jsonb NOT NULL DEFAULT '[]'::jsonb,
  objectives jsonb NOT NULL DEFAULT '[]'::jsonb,
  activities jsonb NOT NULL DEFAULT '[]'::jsonb,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (course_id, slug)
);
CREATE INDEX course_units_course_idx ON public.course_units (course_id, position);
CREATE TABLE public.course_lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id uuid NOT NULL REFERENCES public.course_units(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'video' CHECK (kind IN ('video','podcast','ebook','file','text','quiz','infographic','forum')),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  duration text NOT NULL DEFAULT '',
  media_url text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  quiz jsonb NOT NULL DEFAULT '[]'::jsonb,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX course_lessons_unit_idx ON public.course_lessons (unit_id, position);
CREATE TABLE public.client_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.client_projects(id) ON DELETE CASCADE,
  title text NOT NULL,
  file_path text NOT NULL,
  size_bytes bigint NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX client_files_project_idx ON public.client_files (project_id, created_at DESC);
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  handled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX contact_messages_created_idx ON public.contact_messages (created_at DESC);

GRANT SELECT ON public.courses, public.course_units, public.course_lessons TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.courses, public.course_units, public.course_lessons, public.client_files TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.courses, public.course_units, public.course_lessons, public.client_files, public.contact_messages TO service_role;

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY courses_public_read ON public.courses FOR SELECT TO anon USING (published);
CREATE POLICY courses_auth_read ON public.courses FOR SELECT TO authenticated USING (published OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY courses_insert ON public.courses FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY courses_update ON public.courses FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY courses_delete ON public.courses FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY units_public_read ON public.course_units FOR SELECT TO anon USING (course_id IN (SELECT id FROM public.courses WHERE published));
CREATE POLICY units_auth_read ON public.course_units FOR SELECT TO authenticated USING (course_id IN (SELECT id FROM public.courses WHERE published) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY units_insert ON public.course_units FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY units_update ON public.course_units FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY units_delete ON public.course_units FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY lessons_public_read ON public.course_lessons FOR SELECT TO anon USING (unit_id IN (SELECT u.id FROM public.course_units u JOIN public.courses c ON c.id = u.course_id WHERE c.published));
CREATE POLICY lessons_auth_read ON public.course_lessons FOR SELECT TO authenticated USING (unit_id IN (SELECT u.id FROM public.course_units u JOIN public.courses c ON c.id = u.course_id WHERE c.published) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY lessons_insert ON public.course_lessons FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY lessons_update ON public.course_lessons FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY lessons_delete ON public.course_lessons FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY cf_select ON public.client_files FOR SELECT TO authenticated USING (project_id IN (SELECT id FROM public.client_projects WHERE client_id = (select auth.uid())) OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cf_insert ON public.client_files FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cf_delete ON public.client_files FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY cm_select ON public.contact_messages FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cm_update ON public.contact_messages FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY cm_delete ON public.contact_messages FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE TRIGGER courses_touch BEFORE UPDATE ON public.courses FOR EACH ROW EXECUTE FUNCTION public.touch_content_updated_at();

ALTER TABLE public.client_tasks ADD COLUMN approved_at timestamptz;
ALTER TABLE public.projetos ADD COLUMN restricted boolean NOT NULL DEFAULT false;
ALTER TABLE public.academy_itens ADD COLUMN restricted boolean NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION public.can_view_restricted(_user_id uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role IN ('admin','visitor','client'));
$$;
REVOKE EXECUTE ON FUNCTION public.can_view_restricted(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.can_view_restricted(uuid) TO authenticated, service_role;

DROP POLICY public_read ON public.projetos;
DROP POLICY authenticated_read ON public.projetos;
CREATE POLICY public_read ON public.projetos FOR SELECT TO anon USING (published AND NOT restricted);
CREATE POLICY authenticated_read ON public.projetos FOR SELECT TO authenticated USING ((published AND (NOT restricted OR (select public.can_view_restricted((select auth.uid()))))) OR (select public.has_role((select auth.uid()), 'admin')));
DROP POLICY public_read ON public.academy_itens;
DROP POLICY authenticated_read ON public.academy_itens;
CREATE POLICY public_read ON public.academy_itens FOR SELECT TO anon USING (published AND NOT restricted);
CREATE POLICY authenticated_read ON public.academy_itens FOR SELECT TO authenticated USING ((published AND (NOT restricted OR (select public.can_view_restricted((select auth.uid()))))) OR (select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY media_admin_select ON storage.objects FOR SELECT TO authenticated USING (bucket_id IN ('site-media','client-files') AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY media_admin_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id IN ('site-media','client-files') AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY media_admin_update ON storage.objects FOR UPDATE TO authenticated USING (bucket_id IN ('site-media','client-files') AND (select public.has_role((select auth.uid()), 'admin'))) WITH CHECK (bucket_id IN ('site-media','client-files') AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY media_admin_delete ON storage.objects FOR DELETE TO authenticated USING (bucket_id IN ('site-media','client-files') AND (select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.courses (id, slug, title, subtitle, description, hours, authors, institution, accessibility, published, position) VALUES
 ('11111111-1111-4111-8111-000000000001', 'janelas-para-o-futuro', 'Janelas para o Futuro', 'Acessibilidade Digital e Tecnologias para Inclusão', 'Um curso completo sobre acessibilidade digital, mídias do conhecimento e tecnologias assistivas. Baseado no livro de Renan Binda e Vania Ulbricht do LaMiD/UFSC.', 40, 'Renan Binda & Vania Ulbricht', 'LaMiD - Laboratório de Mídia e Inclusão Digital | UFSC', '["Vídeos com legendas, audiodescrição e LIBRAS","Textos em formato acessível (PDF, EPUB, HTML)","Navegação por teclado garantida","Alto contraste em todos os materiais"]'::jsonb, true, 10);
INSERT INTO public.course_units (id, course_id, slug, title, subtitle, description, duration, lesson_count, topics, objectives, activities, position) VALUES ('11111111-1111-4111-8111-000000000100', '11111111-1111-4111-8111-000000000001', 'inclusao-digital-seculo-xxi', 'A Inclusão Digital no Século XXI', 'Fundamentos, marcos legais e o papel da tecnologia', 'Explore a evolução histórica da acessibilidade digital, os principais marcos legais nacionais e internacionais, e como a tecnologia pode promover a inclusão de pessoas com deficiência.', '8 horas', 12, '["O mundo digital e suas fronteiras invisíveis","Marcos legais e políticas públicas em acessibilidade digital","A tecnologia na promoção da inclusão","WCAG 2.2 e eMAG","Lei Brasileira de Inclusão (LBI)","Convenção da ONU sobre Direitos das Pessoas com Deficiência"]'::jsonb, '["Compreender o panorama atual da exclusão digital","Identificar os principais marcos legais de acessibilidade","Reconhecer o papel das tecnologias assistivas","Analisar estatísticas sobre deficiência no Brasil e no mundo"]'::jsonb, '[{"title":"Análise de Site","description":"Avalie a acessibilidade de um site governamental","type":"Estudo de caso","points":30,"deadline":"10 dias"},{"title":"Quiz Conceitual","description":"Teste sobre marcos legais e diretrizes","type":"Avaliação","points":20,"deadline":"7 dias"}]'::jsonb, 10);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000100', 'video', 'Fronteiras Invisíveis do Digital', 'Análise das barreiras digitais enfrentadas por pessoas com deficiência', '45 min', 10);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000100', 'podcast', 'Legislação e Direitos', 'Entrevista sobre marcos legais da acessibilidade', '32 min', 20);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000100', 'ebook', 'Guia WCAG 2.2', 'Diretrizes de acessibilidade para conteúdo web', '60 min', 30);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000100', 'infographic', 'Linha do Tempo', 'Evolução histórica da acessibilidade digital', '15 min', 40);
INSERT INTO public.course_units (id, course_id, slug, title, subtitle, description, duration, lesson_count, topics, objectives, activities, position) VALUES ('11111111-1111-4111-8111-000000000101', '11111111-1111-4111-8111-000000000001', 'midias-conhecimento-acessibilidade', 'Mídias do Conhecimento e Acessibilidade na Educação', 'Conceitos, potenciais e casos de experiência', 'Descubra o conceito de Mídias do Conhecimento como Sistemas Inteligentes de Mediação e seu potencial transformador para a educação inclusiva.', '10 horas', 15, '["Conceituação de Mídias do Conhecimento","Sistema Inteligente de Mediação (SIM)","Potencial das mídias como mediadoras de inclusão","Casos de experiência: Recursos digitais acessíveis","Narrativas hipermidiáticas acessíveis","Aplicativos gamificados para ensino"]'::jsonb, '["Definir Mídia do Conhecimento e seus componentes","Compreender a tríade Sensação-Associação-Síntese","Analisar casos reais de mídias inclusivas","Identificar características de mídias acessíveis"]'::jsonb, '[{"title":"Análise de Mídia","description":"Identifique elementos de acessibilidade em uma mídia educacional","type":"Análise crítica","points":35,"deadline":"14 dias"},{"title":"Proposta de Melhoria","description":"Sugira melhorias de acessibilidade para uma mídia existente","type":"Projeto","points":25,"deadline":"10 dias"}]'::jsonb, 20);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000101', 'video', 'O que são Mídias do Conhecimento?', 'Conceituação e exemplos práticos', '50 min', 10);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000101', 'video', 'Casos de Experiência', 'Análise de projetos do LaMiD', '40 min', 20);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000101', 'ebook', 'SIM - Sistema Inteligente de Mediação', 'Fundamentos teóricos e aplicações', '90 min', 30);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000101', 'quiz', 'Avaliação Formativa', 'Teste seus conhecimentos sobre MCs', '20 min', 40);
INSERT INTO public.course_units (id, course_id, slug, title, subtitle, description, duration, lesson_count, topics, objectives, activities, position) VALUES ('11111111-1111-4111-8111-000000000102', '11111111-1111-4111-8111-000000000001', 'lamid-pesquisa-aplicada', 'O LaMiD e sua Trajetória em Pesquisa Aplicada', 'Histórico, linhas de pesquisa e o MediaLab do Conhecimento', 'Conheça o Laboratório de Mídia e Inclusão Digital da UFSC, suas linhas de pesquisa e o portfólio de práticas de inclusão digital desenvolvidas.', '6 horas', 8, '["Histórico e missão do LaMiD","Linhas de pesquisa","Práticas de Inclusão Digital e Acessibilidade","MediaLab do Conhecimento","Projetos desenvolvidos","Parcerias e impacto social"]'::jsonb, '["Conhecer a trajetória do LaMiD","Identificar as linhas de pesquisa em acessibilidade","Analisar o portfólio de soluções desenvolvidas","Compreender o modelo MediaLab"]'::jsonb, '[{"title":"Fórum de Discussão","description":"Debata sobre pesquisa aplicada e impacto social","type":"Discussão","points":20,"deadline":"Contínuo"},{"title":"Análise de Projeto","description":"Estude um projeto do LaMiD em profundidade","type":"Estudo de caso","points":30,"deadline":"12 dias"}]'::jsonb, 30);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000102', 'video', 'Conhecendo o LaMiD', 'Tour virtual pelo laboratório', '30 min', 10);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000102', 'podcast', 'Entrevista com Pesquisadores', 'Histórias e desafios da pesquisa aplicada', '45 min', 20);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000102', 'infographic', 'Portfólio de Projetos', 'Visualização dos principais projetos', '20 min', 30);
INSERT INTO public.course_units (id, course_id, slug, title, subtitle, description, duration, lesson_count, topics, objectives, activities, position) VALUES ('11111111-1111-4111-8111-000000000103', '11111111-1111-4111-8111-000000000001', 'engenharia-gestao-midia', 'Engenharia e Gestão da Mídia do Conhecimento', 'Processos, repositórios e classificação de soluções', 'Explore os processos de desenvolvimento e gestão de Mídias do Conhecimento, incluindo a espiral do conhecimento no contexto da acessibilidade.', '8 horas', 10, '["A espiral do conhecimento no contexto da acessibilidade","Repositórios dinâmicos de soluções","Classes de problemas para classificação","Processos do LaMiD","Integração pesquisa-desenvolvimento-gestão","Metodologias de design inclusivo"]'::jsonb, '["Aplicar a espiral do conhecimento à acessibilidade","Utilizar repositórios de soluções de acessibilidade","Classificar problemas e soluções","Implementar processos de gestão inclusiva"]'::jsonb, '[{"title":"Mapeamento de Solução","description":"Classifique uma solução usando o modelo proposto","type":"Aplicação prática","points":35,"deadline":"14 dias"},{"title":"Quiz Avançado","description":"Avaliação sobre processos e metodologias","type":"Avaliação","points":25,"deadline":"7 dias"}]'::jsonb, 40);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000103', 'video', 'Espiral do Conhecimento', 'Teoria aplicada à acessibilidade', '55 min', 10);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000103', 'ebook', 'Guia de Processos', 'Metodologia completa do LaMiD', '70 min', 20);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000103', 'video', 'Repositórios em Ação', 'Demonstração prática de uso', '35 min', 30);
INSERT INTO public.course_units (id, course_id, slug, title, subtitle, description, duration, lesson_count, topics, objectives, activities, position) VALUES ('11111111-1111-4111-8111-000000000104', '11111111-1111-4111-8111-000000000001', 'midias-conhecimento-janela-inclusao', 'Mídias, Conhecimento e a Janela da Inclusão', 'IA generativa, sustentabilidade e o futuro da acessibilidade', 'Reflita sobre o futuro da acessibilidade com IA generativa, políticas de sustentabilidade da inclusão e o compromisso com o conhecimento acessível.', '8 horas', 10, '["Acessibilidade como medida da inteligência da MC","IA generativa e mediação automatizada","Riscos e oportunidades das tecnologias emergentes","Sustentabilidade da Inclusão","Políticas e gestão da Mídia do Conhecimento","O compromisso com o conhecimento acessível"]'::jsonb, '["Avaliar o papel da IA na acessibilidade","Identificar riscos e oportunidades tecnológicas","Propor políticas de sustentabilidade da inclusão","Assumir compromisso com práticas acessíveis"]'::jsonb, '[{"title":"Projeto Final","description":"Desenvolva uma proposta de mídia acessível","type":"Projeto integrador","points":50,"deadline":"21 dias"},{"title":"Reflexão Final","description":"Síntese das aprendizagens do curso","type":"Escrita reflexiva","points":20,"deadline":"7 dias"}]'::jsonb, 50);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000104', 'video', 'IA e Acessibilidade', 'Potenciais e desafios da IA generativa', '60 min', 10);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000104', 'podcast', 'O Futuro da Inclusão', 'Debate sobre tendências e projeções', '40 min', 20);
INSERT INTO public.course_lessons (unit_id, kind, title, description, duration, position) VALUES ('11111111-1111-4111-8111-000000000104', 'ebook', 'Manifesto da Acessibilidade', 'Compromissos para um futuro inclusivo', '45 min', 30);
