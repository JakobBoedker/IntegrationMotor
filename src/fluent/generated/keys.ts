import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'e115cbf469834442a099baaca99b679f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '912ecedb256142e9992e54c4c8b9fff8'
                    }
                    src_server_AuthHandler_ts: {
                        table: 'sys_module'
                        id: 'e998373eb529434b835f8d7bd7e26bc6'
                    }
                    src_server_FieldMapper_ts: {
                        table: 'sys_module'
                        id: '28e2582978484091a4d875372490eee8'
                    }
                    src_server_FormatHandler_ts: {
                        table: 'sys_module'
                        id: 'd2a8f934cd1c42d08267eb804ef385d8'
                    }
                    src_server_IntegrationRouter_ts: {
                        table: 'sys_module'
                        id: '82c76c117d604dbeb0d7870ac185ba4a'
                    }
                    src_server_LogWriter_ts: {
                        table: 'sys_module'
                        id: 'fd7b684a57504a27be0c34a5af2aced1'
                    }
                    src_server_TransportClient_ts: {
                        table: 'sys_module'
                        id: '8dfa26c0487e4bd48204f34d9dcefd36'
                    }
                    src_server_types_ts: {
                        table: 'sys_module'
                        id: 'a52fce142dc448eb8e83041b280d1e9d'
                    }
                    src_server_ValidationEngine_ts: {
                        table: 'sys_module'
                        id: 'a0a91f481c764fc686718e6c4dc2173b'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '009cbec77d6a46fe8ea7a19827c44b93'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'external_entity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '039cd04bbd7f4f6194788c60f396f566'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'sn_field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '072b014a94df43fcbab6915b5681f278'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'oauth_expiry_path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '08ce982059064417aa8d4b805761cc82'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'password'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0a3be373ed2d420f9e8eb48b632dc5b7'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0bef6635ac08488c8074b99bb9974756'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'token_expiry'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0cb8c8750a734d47bd04efbb56e6b4c3'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f8ee7b00ba1412d8f31cb343e195aef'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'default_value'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1165e3bcbf58437ba852176c5240d2fb'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'next_retry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '126d3e24668c4d37a8ad7224ba62fc5a'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'sn_record'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '12a7ad80e4574d31b42ce870f956fba1'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '12ce8be3977c4a6c98792721d5fc29f6'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '13025f55a0104532bffa0bc40ce337bd'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '191808e6d82b4d05b6ff0ca00459e611'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'direction'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c0b2e5ab489427f836f00e7cfaab760'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'client_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d80ccbff99f408596167d33563ebc10'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'last_sync'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1da5fc7e54b34f588a5807c05c077663'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'integration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22a69aaa094f4cd7bd091e544c9c2387'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2379c3f39e824cd9a8673b592bb5c915'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                            value: 'choice4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '24c87fae4cac4e2e8ff996ef4226ea6f'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'direction'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '2559202b24a24a818398fcaf73c37b49'
                        key: {
                            name: 'x_1915483_engine/main.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2b0a9956865741e6ab7afe4d1b3be40c'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'timeout_ms'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d55fc5779bf4284b837f79f25913c95'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'retry_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2df8abbf6c054997bd13e995288b76a4'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'table_map'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3251de3e455f4b5a8c020a9ea0520b04'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3290f7d88b1b44228056e2c4483c1649'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '35f86e9c94d249ec876da796524128c2'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'error_detail'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '38a2ee6be19445fb80d203f763d93dc6'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'next_retry'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '38b56e2ab7144f8b93f2917fdff805d2'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b5dbda6a1724fee82b473da87fe924d'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'validation_script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3baa31b68f374c78af8b44879fb6ba71'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3cd04833f8664c70bc5f09facd4a81be'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'transform_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f7ce2a73ea848f6ae7dc01cfd0eade4'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'last_attempt'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '41b116fa3c36448c9ae618513361e3b5'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'filter_condition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '41c84ed53b454858a40edb8b72cd7cab'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'direction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '43b2faf474f642f58083832006be1bdf'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4414df22bcd845c7bc3626047861279f'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'oauth_scope'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4643230732414d92896f5a09ab957291'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            value: 'choice5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4753f92a2ee04f09a4ab2a89ea559603'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '48c2788240754a459a8503e20a6b855a'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a194b63a2a64e7db0e9507fc0d243bb'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'transform_script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4d64a94833144386b546d4f7890b8013'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'direction'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4f49f278e55940aa8cce3b38614513bf'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'external_field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '509e77ad202a4b018c4f4390a222680a'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'password'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '517d85de3d62419eb35697f7cbe8d29f'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'last_attempt'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52295f68a7b34079aea5e5792d9c79ab'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                            value: 'choice5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52322edf5f29420eb8060d9c74ccca64'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'auth_type'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '567213101ae24116b0e73a74dbbd2ebf'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'duration_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56fc6188337048249c58e3639197da9e'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'client_secret'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '589b6758905f407bb53809c43e95fbcb'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'request_payload'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '58e4365bbb8d4f8aa03825bbe584ee62'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'csv_mode'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '590c4598be57488eb614f79bf2eb0652'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'integration'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5916ffa688aa404cb13c1eee709c3e85'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c725342b84d46ee97737a49b02c7d3f'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5caae4e3941b4a77983aa520839891f2'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            value: 'choice4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '635acfbfc1434dd696b7c0d04bc895e1'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '65e0534aad1b4cc3a7ca19a5d6d78edb'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'username'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66830c481d8a4f93b056522c2f4473ea'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'external_entity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67326782ce754190a6f4b2bd50827bdd'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'auth_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '679856bc5b2b4462a98a2050beb6705a'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'timeout_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '68ab3e2c81a446fdb7b3ee9467cafded'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'on_validation_fail'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '69194357432c403499a8a65ff58ba5b6'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'cached_token'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '69a716a5e1cd429c844d55d1ab245e67'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'auth_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69ddc8ee1a5e4ae39d5d2ad3ed78ced0'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'response_payload'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b24af77b23f41c1b111c43f0c01fc1f'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'last_sync'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6f97ca253aa6462eb478284c485fe931'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'oauth_token_path'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7463cf7cf68341f3b42dce6a0f64c21e'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '752ab05168ea4aa79ca122dddb14a456'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'sn_record'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '756e488ffb6948a3b967acf84079a9f8'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'direction'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7670b552f8da4eaa85b66ed7e28211d0'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            value: 'choice6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '786c70c752214740ac5711f945ebe6e5'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7c2692ea9b8549c49eb32a5f154f036f'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7c2f65a14ae44ef9bdbb21adb680966e'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e41f9c73b49400e8975a948aff5c1fc'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'cached_token'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7eb5d8862e44451196d03744e5014e85'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'oauth_token_path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81f1fa29133a468782e1e400b852fa6b'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'oauth_expiry_path'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '84a57c7c8cac48d7a98474092747b869'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'auth_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8550b900d0454b2290f684b83d5f0ed4'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'oauth_scope'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '85ffd8db63ac4240a1f54f1c9a3728dd'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'token_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88733604bc0e483595efc61f7a757191'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'mandatory'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8a96825dd8974d1897455aa4971ff41d'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'format'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c229a0b79334f17b89f68d811c64406'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'direction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8e29ba5a79154583b2cb6443030a4230'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'sn_table'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8eca5e5ba9e44da880aebd46c151c955'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'format'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8f7eda6abb874bd9841a8945103120f4'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'error_detail'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91d7ebf76a3048faabd335ee349cc0e9'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '92864ace54164a428441f186348ac3bd'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'on_validation_fail'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '961e2c05014e4167bf9b327c5c67a452'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'endpoint_url'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '972ecbb125e94716a5f4c198c7fd895f'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '978fba383eab4725bf3498039ea4f59a'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'mandatory'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9836bcc0383646b2a3bfc3de339f9a41'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'validation_script'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9846a691943d4aa19321da5460f29f32'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'http_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98def8503f8e4d91b91b247618d484b8'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'default_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9a4044741e8443a7961704c4c775bc17'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'direction'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b2b9538642c42eaa89bed9517d9016f'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'sn_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9dca3479b3f84154804c9de94ba9d047'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'filter_condition'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e68b55f167e455e846432f102b11436'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'sn_table'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f210d7e2e1e4427b87dcd57b8ca34da'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'username'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a2737de6f42641ec83f435f1f1b46283'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'on_validation_fail'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a36634b4cb8c4cf082c23894ea652164'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'client_secret'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a43dc0fbc4e247ce9f3b60081af8ef83'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'table_map'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a4af0166454d48afbe56da378b34fa24'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'direction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a4c331b5ae7c4b8f9c881c7cc05ad716'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a86f8c93c2e145efb88ef39b4c5dc15f'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'response_payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa2fda3b4aae47ccaf517342390ab70c'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aebc24177810427f832ba86f1be7959b'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'csv_mode'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af71c340b8ed4fe89c31b2d04abbff82'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_fields'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b0785f074b224af6bb0b94e5ce7e5cff'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'format'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b2b8c8c5b3424f439cd8e5d7f9923df9'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'external_field'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3d8559457344748a9b04da6ed53d868'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'csv_mode'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b51469ae2d77487284544108b92b11d4'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'csv_mode'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b5d79e6e4d4f45d19244b56ce8fd8d6f'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b5f9e6d1df2d40c2bddbff0a09fab99f'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'format'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b95847ffa36e497cb9218e939dccb139'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'integration'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c04dd0db1ca349a4a0400aefb621ce46'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'endpoint_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c0e36b2456374b34a3c9a37ff5c66c50'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'direction'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c103bc5ef73a4c86b27e4680d25598f4'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c1215c8c759746488a965b95ed5d5b2d'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c1b7fccd2bc5450f8b4faa0475f165c0'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'http_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c2ba633c3dc24b3aa3ea85b474b40776'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'on_validation_fail'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c2ba8a38a3cf498ab065229bbd74d474'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'client_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c33c140590cc49bcba1709b5735b02e8'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'table_map'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c4294c7a564b4940a51ee40e86f5b9d9'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'auth_type'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c7a375719ad04a9ca3e4de6eb60a9c5c'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'token_url'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9d68c5c52394aeb9db7e5b08d1e5bcb'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'direction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9e1713157a44f549c385e0205a83edd'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'sn_field'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca44580055db40018f97408870c9e2ca'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'sn_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cab70d987a7f4ffa9db059c1d989f665'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb6e2fa58fe84a298982942657fb7a69'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'auth_type'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'cd0468eb02494ca7ac520d539a93f2a5'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'csv_mode'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cf91ee26a39b454693b6ea7f01083f71'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'format'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0fd2d2348414051a9020c5d3985cf49'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd57379ea7a9446df8dc0d604a706690b'
                        key: {
                            name: 'x_1915483_engine/main'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd605b387837e48d8821737df10fe2517'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'direction'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7370e15352e47518f0273cda7532480'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'max_retries'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd7749a04c2a04272867a9a21a5a2c009'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd80ab375a8fc42fcaff4b55bf663537b'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd8c3cf0e9b194cd29ce8f00ae61dc9b6'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'direction'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dafc231d0141445ca29f773699d15de7'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ddc97ffab49545848b5e35be3ac5c4e6'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df22840b22e24937b5af3cc77f2415a4'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'request_payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'df98322976584d62a9ec4f78d83a6225'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'direction'
                            value: 'choice1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dfcd3a42bee64f16a77a99ce35c508ea'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e0f8b8ab90cf4c599b1e810d5a2ef4f7'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e3fdf9540f5e462c81e93580e96ce92d'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'token_expiry'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e65da5a8626d4654b004241112e843bf'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6abc34d64c94c298d4f9a51eedff487'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                            element: 'table_map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edff4441c4cf438fbddcf907a5102ebd'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'on_validation_fail'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'efcef2343aa84fe5bc87d77d7d03ebb8'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'status'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f11a13bca90243ef80dceda52c5f100a'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f1a7155faebc44b7b24fa043e3a4b0fa'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4098c8060d74c4981c289056f246e6c'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'direction'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f83f2f48c1614f9cac1de9ac49498d76'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'direction'
                            value: 'choice2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f8aaf4e4ed23464bbfd618f4c26a0257'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'max_retries'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'fb21749847674f05ace3b6fa8d4957a3'
                        key: {
                            name: 'x_1915483_engine_integrationfieldmap'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc740e07e84a4f049b54bf4685d2cb8c'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'integration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fc90d5c46a444344ad704bcb42304680'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                            value: 'choice3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'fceac693881c45c2b07e82e53b5929aa'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fcfa94065dcf4c9b82f4b4c3ee70e899'
                        key: {
                            name: 'x_1915483_engine_integrationtablemap'
                            element: 'trigger_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd5e67ec6efa40b7b5d32c2c70461ef5'
                        key: {
                            name: 'x_1915483_engine_integrationlog'
                            element: 'retry_count'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ff25b248621c4a089b62f577b8eaf775'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff38a7102edc46c49d2231908995fe07'
                        key: {
                            name: 'x_1915483_engine_integrationregistry'
                            element: 'format'
                            value: 'choice2'
                        }
                    },
                ]
            }
        }
    }
}
