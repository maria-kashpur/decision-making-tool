export type BlockMap = Record<string, (props: any) => string>;

export type Template =  (props?: Record<string, any>) => string;

export interface Route_data {
  name: string;
  path: string;
  page: Template;
}
