# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Features

* **governance:** align docusaurus changelog and 4-app env template (@tupynambalucas) ([#45](https://github.com/tupynambalucas-dev/org/pull/45)) ([5c21c11](https://github.com/tupynambalucas-dev/org/commit/5c21c1118b654703d234f9a66422f36b46f04b3e))
* **orchestration:** register .github-private in mani workspace and ide config (@tupynambalucas) ([#30](https://github.com/tupynambalucas-dev/org/pull/30)) ([2fc9b3c](https://github.com/tupynambalucas-dev/org/commit/2fc9b3c9988277e8d02e9363cbd7b83a968d40c6))
* **env:** adopt base64 and filesystem path variables for github apps (@tupynambalucas) ([#22](https://github.com/tupynambalucas-dev/org/pull/22)) ([38ece71](https://github.com/tupynambalucas-dev/org/commit/38ece71babaf0c0649cd2e4726df2ff7191775dd))
* **core:** integrate gh-tl CLI extension suite into org-core workspace (@tupynambalucas) ([#14](https://github.com/tupynambalucas-dev/org/pull/14)) ([706b5dd](https://github.com/tupynambalucas-dev/org/commit/706b5dd9347c59c6f8240b2747221eb64aa7497d))
* **mani:** add onboard task targeting gh-onboard extension (@tupynambalucas) ([#13](https://github.com/tupynambalucas-dev/org/pull/13)) ([c7867df](https://github.com/tupynambalucas-dev/org/commit/c7867df09715143fd1cdf7359dfe82da8d53f5cd))
* **workspace:** restore descriptive domain names across workspace folders (@tupynambalucas) ([#11](https://github.com/tupynambalucas-dev/org/pull/11)) ([f72f23b](https://github.com/tupynambalucas-dev/org/commit/f72f23b70225d8f45c573a33e6f52af3eecd9b08))
* **search:** configure ripgrep ignore overrides for sovereign workspaces (@tupynambalucas) ([#9](https://github.com/tupynambalucas-dev/org/pull/9)) ([8996c77](https://github.com/tupynambalucas-dev/org/commit/8996c777f284720664e77c8a3b1555daea768b39))
* **workspace:** include org-core root in multi-root workspace folders (@tupynambalucas) ([#4](https://github.com/tupynambalucas-dev/org/pull/4)) ([4f5cb3f](https://github.com/tupynambalucas-dev/org/commit/4f5cb3f09a3d3775f86c829da3cb09cbcdd11110))
* **ide:** configure search indexing to scan managed multi-repo directories (@tupynambalucas) ([#3](https://github.com/tupynambalucas-dev/org/pull/3)) ([0b01971](https://github.com/tupynambalucas-dev/org/commit/0b01971bfad929c6032a0d28c247a1c7f0d33120))
* **orchestration:** replace git submodules with mani workspace manifest (@tupynambalucas) ([#2](https://github.com/tupynambalucas-dev/org/pull/2)) ([3d67ed7](https://github.com/tupynambalucas-dev/org/commit/3d67ed7aad2acea6ee9bc0d09ad7a19c3df8b1ce))
* **architecture:** integrate agent-toolkit submodule, Approach A manifests, and update workspace submodules (@tupynambalucas) ([e5bbe40](https://github.com/tupynambalucas-dev/org/commit/e5bbe40d2ea208f292c283ac87102bb28cde2bd2))
* **meta:** initialize meta-repository orchestrating .github, platform, and docs (@tupynambalucas) ([4fa4a48](https://github.com/tupynambalucas-dev/org/commit/4fa4a48a161be349643dc91cd406296d39f511f7))


### Bug Fixes

* **changelog:** align git-cliff template with docusaurus pr link standard (@tupynambalucas) ([#44](https://github.com/tupynambalucas-dev/org/pull/44)) ([373e7dc](https://github.com/tupynambalucas-dev/org/commit/373e7dcfdc9bd5f4cdcc38076cb00c7efbaecd8a))
* **agents:** remove redundant platform plugin path from root plugins.json (@tupynambalucas) ([#34](https://github.com/tupynambalucas-dev/org/pull/34)) ([1b085eb](https://github.com/tupynambalucas-dev/org/commit/1b085eb4dba6c759e68c569a7fac3544309569d2))
* **mani:** stream status output to avoid cli table hang (@tupynambalucas) ([#17](https://github.com/tupynambalucas-dev/org/pull/17)) ([5e51a2f](https://github.com/tupynambalucas-dev/org/commit/5e51a2faf484baa21f065fa5bc93b71d9cfffa7a))
* **workspace:** bind cli launch task to org-core root workspace (@tupynambalucas) ([#8](https://github.com/tupynambalucas-dev/org/pull/8)) ([798efd2](https://github.com/tupynambalucas-dev/org/commit/798efd2126956bc6c96e676c0f53e1cb6ad6479f))
* **workspace:** disable ignore file filtering and parent propagation (@tupynambalucas) ([#7](https://github.com/tupynambalucas-dev/org/pull/7)) ([0242367](https://github.com/tupynambalucas-dev/org/commit/024236767c8383c43af7d41b80bd0aa9cb3c1e18))
* **workspace:** remove parent root overlap to restore multi-root child indexing (@tupynambalucas) ([#6](https://github.com/tupynambalucas-dev/org/pull/6)) ([bd0dee1](https://github.com/tupynambalucas-dev/org/commit/bd0dee161f6237a0c987290816db12a280442d1c))
* **ide:** move managed repo ignores to local exclude to restore deep chat indexing (@tupynambalucas) ([#5](https://github.com/tupynambalucas-dev/org/pull/5)) ([7362c39](https://github.com/tupynambalucas-dev/org/commit/7362c39e0860a84c44e026b7d851a6cf45fcf2f1))


### Documentation

* **org:** update foundation context map and remove token-broker-operator skill (@tupynambalucas) ([#58](https://github.com/tupynambalucas-dev/org/pull/58)) ([78078d3](https://github.com/tupynambalucas-dev/org/commit/78078d38114de7066466af7277c5e079da99b134))
* **org:** standardize AGENTS.md Context Map and add mani audit-agents task (@tupynambalucas) ([#57](https://github.com/tupynambalucas-dev/org/pull/57)) ([f799ba7](https://github.com/tupynambalucas-dev/org/commit/f799ba76b647363994ef0b8a103b44a8227cf78f))
* **org:** list consolidated plugin-identity app skills in AGENTS.md (@tupynambalucas) ([#55](https://github.com/tupynambalucas-dev/org/pull/55)) ([26d07bc](https://github.com/tupynambalucas-dev/org/commit/26d07bcf2d782185bc8b6939584a2effc045e150))
* **references:** rename Discord bot token to org-comms (@tupynambalucas) ([#54](https://github.com/tupynambalucas-dev/org/pull/54)) ([944e0aa](https://github.com/tupynambalucas-dev/org/commit/944e0aad3a2ee4a48dff23fa0ec5aceb956f1d8c))
* **references:** sync Discord ops bitfield 805325968 and cf OAuth note (@tupynambalucas) ([#53](https://github.com/tupynambalucas-dev/org/pull/53)) ([270d06d](https://github.com/tupynambalucas-dev/org/commit/270d06de99fe0c595b98fb0a82066ee9aaca61e7))
* **references:** add Diataxis enterprise token governance hub (@tupynambalucas) ([#52](https://github.com/tupynambalucas-dev/org/pull/52)) ([98859a9](https://github.com/tupynambalucas-dev/org/commit/98859a99091e959d63389ee528a89f19dd28470c))
* **governance:** align root router with 3-state plan lifecycle standard (@tupynambalucas) ([#48](https://github.com/tupynambalucas-dev/org/pull/48)) ([a0a0557](https://github.com/tupynambalucas-dev/org/commit/a0a05572d9d0dd8af9b8f179c4bfc0b64f3658d6))
* **agents:** align root context router and env example for unified github-repo plugin (@tupynambalucas) ([#40](https://github.com/tupynambalucas-dev/org/pull/40)) ([8841439](https://github.com/tupynambalucas-dev/org/commit/88414399a0316e4812608423a971c755abe717ac))
* **changelog:** align with docusaurus pull request link format (@tupynambalucas) ([#39](https://github.com/tupynambalucas-dev/org/pull/39)) ([079f502](https://github.com/tupynambalucas-dev/org/commit/079f50243988e60632e711f9e304db5c7115d1b3))
* **changelog:** create keep a changelog file (@tupynambalucas) ([#38](https://github.com/tupynambalucas-dev/org/pull/38)) ([3914485](https://github.com/tupynambalucas-dev/org/commit/39144858c13b78ced0a02e9cc075169d0441b0cd))
* **agents:** update required skills for 5 modular github plugins (@tupynambalucas) ([#37](https://github.com/tupynambalucas-dev/org/pull/37)) ([593925b](https://github.com/tupynambalucas-dev/org/commit/593925b5dbbdd961ca1b9ced0962c0e23a02b3d1))
* **meta:** align workstation subsystem references with ddd refactor (@tupynambalucas) ([a36a6ff](https://github.com/tupynambalucas-dev/org/commit/a36a6ff34d1693012ff2829893c7d5ecde661ab5))
* **governance:** register profile plugin and linkedin mcp in context routers (@tupynambalucas) ([#35](https://github.com/tupynambalucas-dev/org/pull/35)) ([3e9a2d6](https://github.com/tupynambalucas-dev/org/commit/3e9a2d631aad23fa07264baae694e9d7a54a5bea))
* **readme:** standardize meta-repository root documentation (@tupynambalucas) ([#32](https://github.com/tupynambalucas-dev/org/pull/32)) ([c3007b7](https://github.com/tupynambalucas-dev/org/commit/c3007b7b6c22fad7aedc6b612719af85948109d4))
* **agents:** document plan dual-storage and required skills (@tupynambalucas) ([#29](https://github.com/tupynambalucas-dev/org/pull/29)) ([8cab581](https://github.com/tupynambalucas-dev/org/commit/8cab5813a4748f64fed5979cf0e28a3c733852a7))
* **env:** reorganize env templates partitioned by domain plugin (@tupynambalucas) ([#26](https://github.com/tupynambalucas-dev/org/pull/26)) ([9d7f753](https://github.com/tupynambalucas-dev/org/commit/9d7f753b835020893f250a25670e8cf4fbb88b4f))
* **agents:** document dual consumption model and sovereign launchers (@tupynambalucas) ([#25](https://github.com/tupynambalucas-dev/org/pull/25)) ([f9a3edd](https://github.com/tupynambalucas-dev/org/commit/f9a3edd2cce671fd7a42da97c0df0566cd07e058))
* **env:** update Tier 1 comment to reference @tupynambalucas-dev/mcp-github-org (@tupynambalucas) ([#24](https://github.com/tupynambalucas-dev/org/pull/24)) ([d20c14b](https://github.com/tupynambalucas-dev/org/commit/d20c14b2c147354dc32604cf5f6704dc42028fda))
* **env:** add github app machine identity variables to template (@tupynambalucas) ([#18](https://github.com/tupynambalucas-dev/org/pull/18)) ([6f06d25](https://github.com/tupynambalucas-dev/org/commit/6f06d258ec08a77d4b0d7eb9d345351256b681b1))
* **readme:** update fallback resolution to reflect per-plugin launchers (@tupynambalucas) ([#16](https://github.com/tupynambalucas-dev/org/pull/16)) ([df4573b](https://github.com/tupynambalucas-dev/org/commit/df4573b3e4ad1583d0397f46934855617017e07a))
* **env:** document playwright mcp pairing variables in env example (@tupynambalucas) ([#15](https://github.com/tupynambalucas-dev/org/pull/15)) ([547c570](https://github.com/tupynambalucas-dev/org/commit/547c57094b8181ff412565aeccabb053672e2fd9))
* **umbrella:** update root readme, agents router, and bump submodule heads (@tupynambalucas) ([78c7d19](https://github.com/tupynambalucas-dev/org/commit/78c7d19bf313e7f5e12783c4e41896bc92ac366b))


### Code Refactoring

* **workspace:** restructure meta-repository to org and consolidate user namespace (@tupynambalucas) ([#46](https://github.com/tupynambalucas-dev/org/pull/46)) ([e9e6af6](https://github.com/tupynambalucas-dev/org/commit/e9e6af633596e9cbc014bc0e26c152586f9adc9d))
* **orchestration:** standardize lefthook and route verify to foundation (@tupynambalucas) ([#43](https://github.com/tupynambalucas-dev/org/pull/43)) ([a243e27](https://github.com/tupynambalucas-dev/org/commit/a243e2726bd35d212ced3f0266510c9174c8dd36))
* **env:** standardize github app environment variable names without reserved prefix (@tupynambalucas) ([#23](https://github.com/tupynambalucas-dev/org/pull/23)) ([be2898c](https://github.com/tupynambalucas-dev/org/commit/be2898cfe82c836febfe113df1fa5e0299b77ad9))
* **mani:** update verify-workstation target to governance repository (@tupynambalucas) ([#12](https://github.com/tupynambalucas-dev/org/pull/12)) ([3f9d272](https://github.com/tupynambalucas-dev/org/commit/3f9d272e314ac83e704278b0a21d166a2d6e984e))
* **vcs:** standardize managed repository ignores in gitignore (@tupynambalucas) ([#10](https://github.com/tupynambalucas-dev/org/pull/10)) ([88ece61](https://github.com/tupynambalucas-dev/org/commit/88ece61156ed919bd466e930886e1f18188c0142))



### New Contributors

* @tupynambalucas made their first contribution in [#59](https://github.com/tupynambalucas-dev/org/pull/59)
