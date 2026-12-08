import type { TemplateRegistry } from '@/core/types/template';
import ClassicTemplate from './free/classic/Template';
import classicMeta from './free/classic/meta';
import ModernTemplate from './free/modern/Template';
import modernMeta from './free/modern/meta';
import MinimalTemplate from './free/minimal/Template';
import minimalMeta from './free/minimal/meta';
import BoldTemplate from './free/bold/Template';
import boldMeta from './free/bold/meta';
import AirTemplate from './free/air/Template';
import airMeta from './free/air/meta';
import ExecutiveTemplate from './paid/executive/Template';
import executiveMeta from './paid/executive/meta';
import CreativeTemplate from './paid/creative/Template';
import creativeMeta from './paid/creative/meta';
import ElegantTemplate from './paid/elegant/Template';
import elegantMeta from './paid/elegant/meta';
import CorporateTemplate from './paid/corporate/Template';
import corporateMeta from './paid/corporate/meta';
import TechTemplate from './paid/tech/Template';
import techMeta from './paid/tech/meta';
import TimelineTemplate from './paid/timeline/Template';
import timelineMeta from './paid/timeline/meta';

export const templateRegistry: TemplateRegistry = {
  classic: { component: ClassicTemplate, meta: classicMeta },
  modern: { component: ModernTemplate, meta: modernMeta },
  minimal: { component: MinimalTemplate, meta: minimalMeta },
  bold: { component: BoldTemplate, meta: boldMeta },
  air: { component: AirTemplate, meta: airMeta },
  executive: { component: ExecutiveTemplate, meta: executiveMeta },
  creative: { component: CreativeTemplate, meta: creativeMeta },
  elegant: { component: ElegantTemplate, meta: elegantMeta },
  corporate: { component: CorporateTemplate, meta: corporateMeta },
  tech: { component: TechTemplate, meta: techMeta },
  timeline: { component: TimelineTemplate, meta: timelineMeta },
};
