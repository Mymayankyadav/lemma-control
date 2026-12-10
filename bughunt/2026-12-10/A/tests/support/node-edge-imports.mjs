// Resolve only the three pinned Deno npm imports exercised by the local MCP tests.
import {registerHooks} from 'node:module';
import {register} from 'tsx/esm/api';
const known=new Map([
  ['npm:@modelcontextprotocol/server@2.4.0','@modelcontextprotocol/server'],
  ['npm:@supabase/supabase-js@2.118.0','@supabase/supabase-js'],
  ['npm:zod@4.3.6','zod'],
]);
registerHooks({resolve(specifier,context,nextResolve){
  for(const [from,to] of known){
    if(specifier===from||specifier.startsWith(from+'/'))return nextResolve(to+specifier.slice(from.length),context);
  }
  return nextResolve(specifier,context);
}});
register();
