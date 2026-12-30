import { Service } from '@angular/core';
import { DefaultUrlSerializer, UrlTree } from '@angular/router';

/** Query params that hold a list of ids. */
const LISTS = ['stage'];

/** Writes ?stage=a,b instead of ?stage=a&stage=b. */
@Service()
export class ShortLists extends DefaultUrlSerializer {
  override parse(url: string): UrlTree {
    const tree = super.parse(url);
    for (const name of LISTS) {
      const value = tree.queryParams[name];
      // A single value stays a string, as with the default serializer.
      // The router relies on that when it creates links.
      if (value?.includes(',')) tree.queryParams[name] = value.split(',');
    }
    return tree;
  }

  override serialize(tree: UrlTree): string {
    const params = { ...tree.queryParams };
    for (const name of LISTS) {
      if (Array.isArray(params[name])) params[name] = params[name].join(',') || [];
    }
    return super.serialize(new UrlTree(tree.root, params, tree.fragment));
  }
}
