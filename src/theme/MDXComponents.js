import React from 'react';
// Importing the original mapper + our components according to the Docusaurus doc
import MDXComponents from '@theme-original/MDXComponents';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Columns from '@site/src/components/Columns';
import Column from '@site/src/components/Column';
import Card from '@site/src/components/Card';
import VideoCard from '@site/src/components/v2/VideoCard';
import Figure from '@site/src/components/v2/Figure';
import Verify from '@site/src/components/v2/Verify';

export default {
  // Reusing the default mapping
  ...MDXComponents,
  Columns,
  Column,
  Card,
  // Available in every page without an import (docs-v2 writing guide)
  Tabs,
  TabItem,
  VideoCard,
  Figure,
  Verify,
};
