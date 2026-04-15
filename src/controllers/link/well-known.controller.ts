import { Controller, Get, Header } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

const APPLE_TEAM_ID = "D9446CQ8S2";
const IOS_BUNDLE_ID = "dev.millionsolutions.faduapp";
const ANDROID_PACKAGE = "dev.millionsolutions.faduapp";

@ApiTags("WellKnown")
@Controller(".well-known")
export class WellKnownController {
  /**
   * Universal links — Apple looks up this file at
   * https://muyapp.com/.well-known/apple-app-site-association
   * and uses it to associate `applinks:muyapp.com` with the iOS app.
   *
   * Replace SHA256 of the Android signing cert in assetlinks.json before
   * shipping App Links on Android.
   */
  @Get("apple-app-site-association")
  @Header("Content-Type", "application/json")
  appleAppSiteAssociation() {
    return {
      applinks: {
        apps: [],
        details: [
          {
            appID: `${APPLE_TEAM_ID}.${IOS_BUNDLE_ID}`,
            paths: [
              "/opinion/*",
              "/materia/*",
              "/subject/*",
              "/oferta/*",
              "/job/*",
              "/download",
            ],
          },
        ],
      },
    };
  }

  @Get("assetlinks.json")
  @Header("Content-Type", "application/json")
  assetLinks() {
    return [
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: ANDROID_PACKAGE,
          // TODO: replace with the SHA256 fingerprint of the production keystore.
          sha256_cert_fingerprints: ["REPLACE_WITH_PRODUCTION_SHA256"],
        },
      },
    ];
  }
}
