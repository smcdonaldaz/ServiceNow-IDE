import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "cf130fc77db14c80a9b7418f75fcf348"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "1e83f97cb3044fa5a48f9b87c5902a43"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "339c0df9f4994819a5d9f36bf6279691"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "a36a352e94224ef9ae70bbae5fc581e7"
                        }
                    };
                composite: [
                        {
                            "table": "sys_module",
                            "id": "a949cf31cf594c8d9f8fce4b4100aee9",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "index.js"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "cd9702865a5d4f749217241f63f54adc",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "cyclonedx/bom.json"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "e6784f07850f4d79b9245e3a3e91c27b",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "package.json"
                            }
                        }
                    ];
            }
        }
    }
}
