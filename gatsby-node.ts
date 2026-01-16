import type { GatsbyNode } from 'gatsby';

export const onCreatePage: GatsbyNode['onCreatePage'] = ({ page, actions }) => {
  const { deletePage } = actions;

  // Ignore all component folders inside pages
  if (page.path.includes('/components/')) {
    deletePage(page);
  }

  // Optional: build only home-9 as main site when env flag is set
  if (process.env.ONLY_HOME9 === 'true') {
    const allowedPaths = ['/', '/single/home-9/'];
    if (!allowedPaths.includes(page.path)) {
      deletePage(page);
    }
  }
};
