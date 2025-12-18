
export enum VisualStyle {
  PENCIL_SKETCH = 'Pencil Sketch',
  DRAFT_LINES = 'Draft/Unfinished Lines',
  SOFT_ANIME = 'Soft Anime Illustration',
  STORYBOARD = 'Storyboard Composition',
  ETHEREAL_INK = 'Ethereal Ink Wash'
}

export interface ShotPlan {
  shotNumber: number;
  description: string;
  visualFocus: string;
  emotionalKeyword: string;
  lighting: string;
}

export interface DirectorResponse {
  emotionalAnalysis: string;
  ipContext: string;
  characters: string[];
  styleDecision: string;
  loraLayers: {
    world: string;
    faction: string;
    individual: string;
  };
  mainPrompt: string;
  negativePrompt: string;
  storyboard: ShotPlan[];
  technicalSuggestions: {
    sampling: string;
    steps: number;
    cfg: number;
  };
}
