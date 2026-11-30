import type {MetadataRoute} from 'next';
import {SITE_URL} from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    {path: '/', changeFrequency: 'monthly', priority: 1},
    {path: '/services', changeFrequency: 'monthly', priority: 0.9},
    {path: '/services/epoxy-flooring', changeFrequency: 'monthly', priority: 0.8},
    {path: '/services/epoxy-flake-flooring', changeFrequency: 'monthly', priority: 0.8},
    {path: '/services/renovation-painting', changeFrequency: 'monthly', priority: 0.8},
    {path: '/projects', changeFrequency: 'monthly', priority: 0.8},
    {path: '/about', changeFrequency: 'yearly', priority: 0.6},
    {path: '/faqs', changeFrequency: 'monthly', priority: 0.6},
    {path: '/contact', changeFrequency: 'yearly', priority: 0.7},
  ] as const;

  return pages.map(({path, changeFrequency, priority}) => ({
    url: new URL(path, SITE_URL).href,
    lastModified,
    changeFrequency,
    priority,
  }));
}
