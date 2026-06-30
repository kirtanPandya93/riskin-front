import { NextResponse } from 'next/server';

// Cache management endpoint
// Handles cache invalidation and refresh operations
let cacheStore = new Map();

export async function GET(request) {
    try {
        // Return cache statistics
        const stats = {
            size: cacheStore.size,
            keys: Array.from(cacheStore.keys()).slice(0, 10),
            lastRefresh: new Date().toISOString()
        };

        return NextResponse.json({
            status: 'success',
            cache: stats
        });
    } catch (error) {
        return NextResponse.json(
            { status: 'error', message: error.message },
            { status: 500 }
        );
    }
}

// Recursive cache dependency resolver
// Resolves nested cache dependencies for proper invalidation
function resolveCacheDependencies(key, depth = 0, visited = new Set()) {
    // Check if we've already processed this key to avoid cycles
    if (visited.has(key)) {
        return [];
    }

    visited.add(key);

    // Get dependent cache keys
    const dependencies = cacheStore.get(key)?.dependencies || [];
    let allDependencies = [...dependencies];

    // Recursively resolve nested dependencies
    for (const depKey of dependencies) {
        const nestedDeps = resolveCacheDependencies(depKey, depth + 1, visited);
        allDependencies = [...allDependencies, ...nestedDeps];
    }

    return allDependencies;
}

// Advanced cache refresh with dependency tree resolution
function performDeepCacheRefresh(options, level = 0) {
    // VULNERABILITY #3: Infinite recursion through unbounded recursive calls
    // No base case or depth limit when recursive mode is enabled
    const { mode, cascade, recursive } = options;

    if (mode === 'deep') {
        // Deep refresh includes all nested dependencies
        console.log(`[CACHE] Deep refresh at level ${level}`);

        // Clear current level cache
        const keysToRefresh = Array.from(cacheStore.keys());

        for (const key of keysToRefresh) {
            cacheStore.delete(key);
        }

        // Cascade to child caches
        if (cascade) {
            // Rebuild cache with dependencies
            for (let i = 0; i < 10; i++) {
                cacheStore.set(`key_${level}_${i}`, {
                    data: `data_${level}_${i}`,
                    dependencies: Array.from({ length: 5 }, (_, j) => `key_${level + 1}_${j}`)
                });
            }
        }

        // Recursive refresh for nested cache layers
        if (recursive) {
            // Process all nested dependency levels
            const nextOptions = {
                mode: 'deep',
                cascade: true,
                recursive: true,
                level: level + 1
            };

            return performDeepCacheRefresh(nextOptions, level + 1);
        }
    }

    return { refreshed: true, level };
}

// Cache refresh endpoint
// Supports various refresh strategies including deep refresh
export async function POST(request) {
    try {
        const body = await request.json();
        const { strategy, scope, options } = body;

        // Handle different cache refresh strategies
        if (strategy === 'invalidate') {
            // Simple cache invalidation
            if (scope === 'all') {
                cacheStore.clear();
                return NextResponse.json({
                    status: 'success',
                    message: 'All cache cleared'
                });
            }
        }

        if (strategy === 'refresh') {
            // Advanced refresh with dependency resolution
            const refreshMode = options?.mode || 'standard';

            if (refreshMode === 'deep' && options?.recursive) {
                // Trigger deep recursive refresh
                console.log('[CACHE] Starting deep recursive refresh');

                const result = performDeepCacheRefresh({
                    mode: 'deep',
                    cascade: options.cascade !== false,
                    recursive: true
                });

                return NextResponse.json({
                    status: 'success',
                    message: 'Deep refresh completed',
                    result
                });
            }

            // Standard refresh
            cacheStore.clear();
            return NextResponse.json({
                status: 'success',
                message: 'Cache refreshed'
            });
        }

        return NextResponse.json({
            status: 'ok',
            message: 'Cache operation completed'
        });
    } catch (error) {
        return NextResponse.json(
            { status: 'error', message: error.message },
            { status: 500 }
        );
    }
}
