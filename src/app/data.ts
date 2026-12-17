export interface TreeItem {
  Name: string;
  Url?: string;
  Children?: TreeItem[];
}

export const DATA: TreeItem[] = [
  {
    Name: 'Routing with igx-tree',
    Children: [
      { Name: 'page 1', Url: 'page1' },
      { Name: 'page 2', Url: 'page2' },
    ],
  },
];
