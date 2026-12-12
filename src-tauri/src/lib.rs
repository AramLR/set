// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

use tauri_plugin_sql::{Builder, Migration, MigrationKind};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let initial_migration = Migration {
        version: 1,
        description: "create_initial_tables",
        sql: "CREATE TABLE users (ID INTEGER PRIMARY KEY, name TEXT, password TEXT);",
        kind: MigrationKind::Up,
    };

    let migrations = vec![initial_migration];

    tauri::Builder::default()
        .plugin(
            Builder::new()
                .add_migrations("sqlite:set.db", migrations)
                .build(),
        )
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
