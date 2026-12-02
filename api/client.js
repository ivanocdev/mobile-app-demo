/**
 * Data client for the mobile app.
 *
 * With Supabase credentials (EXPO_PUBLIC_SUPABASE_URL / _ANON_KEY) it talks
 * to the same project as the web app. Without them it uses an in-memory demo
 * database with fictional warehouse data, so the app can be tried right away.
 */
import { createClient } from "@supabase/supabase-js";
import { createDemoClient } from "../demo/demo-db";
import { seed, relations } from "../demo/seed";
import { rpc } from "../demo/rpc";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const isDemo = !(url && anonKey);

export const supabase = isDemo
  ? createDemoClient({ seed, relations, rpc, storageKey: "rackly-mobile-demo-v1" })
  : createClient(url, anonKey);
