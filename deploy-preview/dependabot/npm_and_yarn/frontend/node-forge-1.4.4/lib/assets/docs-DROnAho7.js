const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["lib/assets/components-DfdY4GFs.js","lib/assets/shared-DXny_xXm.js","lib/assets/rolldown-runtime-DK3Fl9T5.js","lib/assets/shared-C0IVA-dK.css"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{$t as t,A as n,An as r,Bn as i,Cn as a,Dn as o,En as s,Fn as c,Fr as l,Gt as u,Hn as d,Hr as f,Ia as p,In as m,Ir as h,It as ee,K as te,Ka as g,Kr as _,Li as ne,Ln as re,Lr as v,Mn as ie,Nn as ae,Nr as oe,Nt as se,On as ce,Pa as y,Pn as le,Pr as b,Qa as x,Qt as ue,Rn as de,Sn as fe,Sr as S,Ti as C,Tn as pe,Un as me,Ur as w,V as he,Vi as ge,Vn as _e,Wn as T,Wr as E,Xn as D,Yn as O,Z as ve,Zt as ye,_ as k,a as A,c as j,d as M,da as N,f as P,fn as F,ft as be,g as I,h as xe,hn as L,hr as Se,i as R,j as Ce,ji as z,jn as we,k as Te,ki as Ee,kn as De,l as Oe,m as ke,mn as B,mr as V,n as H,nt as Ae,o as U,oa as je,ot as Me,p as W,pn as G,r as K,rn as Ne,s as q,sa as J,sn as Pe,t as Fe,u as Y,ut as Ie,v as X,vi as Le,vt as Z,wn as Re,xn as ze,xt as Be,y as Ve,yn as He,yt as Ue,zi as Q,zn as We,zt as $}from"./shared-DXny_xXm.js";var Ge=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/configure-webfeed-url-via-local-group-policy-on-the-client-BzmZh0rB.png`,Ke=e({default:()=>Ye,title:()=>Je}),qe={class:`markdown-body`},Je=`Deploy RAWeb workspaces`,Ye={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Deploy RAWeb workspaces`}}),(e,t)=>{let n=Q(`RouterLink`);return z(),v(`div`,qe,[b(`p`,null,[t[1]||=w(`On Windows, you can deploy RAWeb workspaces to clients via Group Policy. This will automatically configure the workspace URL on the client without user interaction. See `,-1),E(n,{to:`/docs/workspaces/`},{default:N(()=>[...t[0]||=[w(`Access RAWeb resources as a workspace`,-1)]]),_:1}),t[2]||=w(` for more information.`,-1)]),E(g($),{severity:`caution`,title:`Caution`},{default:N(()=>[...t[3]||=[w(` The user account on the client must have a valid account on the RAWeb server in order to access the workspace. `,-1)]]),_:1}),t[15]||=b(`p`,null,`Use the following steps to deploy RAWeb workspaces via Group Policy:`,-1),b(`ol`,null,[t[11]||=b(`li`,null,[w(`Open the Group Policy Management Console (`),b(`code`,null,`gpmc.msc`),w(`). Alternatively, you can use the Local Group Policy Editor (`),b(`code`,null,`gpedit.msc`),w(`) on the client machine.`)],-1),t[12]||=b(`li`,null,[w(`Navigate to\xA0`),b(`strong`,null,`User Configuration » Administrative Templates » Windows Components » Remote Desktop Services » RemoteApp and Desktop Connections`),w(`.`),b(`br`),b(`img`,{alt:``,src:Ge,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[13]||=b(`li`,null,[w(`Double click the policy setting\xA0`),b(`strong`,null,`Specify default connection URL`),w(`.`)],-1),b(`li`,null,[t[5]||=w(`Click\xA0`,-1),t[6]||=b(`strong`,null,`Enabled`,-1),t[7]||=w(`\xA0and\xA0enter the `,-1),E(n,{to:`/docs/workspaces/#workspace-url`},{default:N(()=>[...t[4]||=[w(`RAWeb workspace URL`,-1)]]),_:1}),t[8]||=w(` in the `,-1),t[9]||=b(`strong`,null,`Default connection URL`,-1),t[10]||=w(` text box.`,-1)]),t[14]||=b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(`.`)],-1)])])}}},Xe=e({default:()=>$e,title:()=>Qe}),Ze={class:`markdown-body`},Qe=`Install RAWeb`,$e={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Install RAWeb`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`CodeBlock`);return z(),v(`div`,Ze,[t[12]||=b(`h2`,null,`Understanding RAWeb’s installation requirements`,-1),t[13]||=b(`h3`,null,`Server`,-1),t[14]||=b(`p`,null,`RAWeb is built using a combination of ASP.NET and Vue.js, and it runs on Internet Information Services (IIS). Therefore, to install and run RAWeb, your system must be a Windows machine capable of running IIS and ASP.NET web applications.`,-1),b(`p`,null,[t[1]||=w(`For more information about supported installation environments, including specific Windows versions, refer to our `,-1),E(n,{to:`/docs/supported-environments`},{default:N(()=>[...t[0]||=[w(`supported environments documentation`,-1)]]),_:1}),t[2]||=w(`.`,-1)]),t[15]||=b(`h3`,null,`Clients`,-1),t[16]||=b(`p`,null,`Any client device can connect to RAWeb using a modern web browser, such as Microsoft Edge, Google Chrome, Mozilla Firefox, or Safari. Older versions of these browsers may not be fully supported.`,-1),b(`p`,null,[t[4]||=w(`Additionally, RAWeb exposes RemoteApps and desktops using the Terminal Server Workspace Provisioning specification, so any client that supports MS-TWSP workspaces can load RAWeb’s resources. You can review the steps for using workspaces in our `,-1),E(n,{to:`/docs/workspaces`},{default:N(()=>[...t[3]||=[w(`Access RAWeb resources as a workspace documentation`,-1)]]),_:1}),t[5]||=w(`. Microsoft provides clients for Windows, macOS, iOS/iPadOS, and Android.`,-1)]),t[17]||=f(`<h2 id="installation">Installation</h2><p>RAWeb provides a few different installation methods. The easiest way to get started is to use our installation wizard, which automatically installs RAWeb and any required components.</p><p>Jump to a section:</p><ul><li><a href="docs/installation/#interactive-installation-script">Interactive installation script (recommended)</a></li><li><a href="docs/installation/#non-interactive-installation">Non-interactive installation</a></li><li><a href="docs/installation/#install-unreleased-features">Install unreleased features</a></li><li><a href="docs/installation/#manual-installation-in-iis">Manual installation in IIS</a></li><li><a href="docs/installation/#install-development-branches">Install development branches</a></li></ul><h3 id="interactive-installation-script">Interactive installation wizard (recommended)</h3><ol><li><strong>Download and run the installer for the latest release.</strong></li></ol>`,6),t[18]||=b(`a`,{href:`https://install.raweb.app/latest`,rel:`nofollow`},[b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:`https://install.raweb.app/buttons/download-and-install-raweb-dark.svg`}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:`https://install.raweb.app/buttons/download-and-install-raweb-light.svg`}),b(`img`,{src:`https://install.raweb.app/buttons/download-and-install-raweb-light.svg`,alt:`Download and install the latest release`,height:`32`,style:{"padding-inline-start":`40px`,"margin-top":`-0.5rem`},xmlns:`http://www.w3.org/1999/xhtml`})])],-1),t[19]||=b(`ol`,{start:`2`},[b(`li`,null,[b(`p`,null,[b(`strong`,null,`Follow the prompts.`)])]),b(`li`,null,[b(`p`,null,[b(`strong`,null,`Install web client prerequisites.`),b(`br`),w(` If you plan to use the web client connection method, follow the instructions in our `),b(`a`,{href:`https://raweb.app/docs/web-client/prerequisites`,target:`_blank`,rel:`noopener noreferrer`},`web client prerequisites documentation`),w(` to install and configure the required software.`)])])],-1),E(g($),{title:`Note`},{default:N(()=>[...t[6]||=[w(` Internet Information Services (IIS) or other required components are not already installed, the RAWeb installer will retrieve and install them. `,-1)]]),_:1}),t[20]||=b(`p`,null,[w(`To install other versions, visit the `),b(`a`,{href:`https://github.com/kimmknight/raweb/releases`,target:`_blank`,rel:`noopener noreferrer`},`the releases page`),w(` on GitHub.`)],-1),t[21]||=b(`h3`,{id:`non-interactive-installation`},`Non-interactive installation`,-1),t[22]||=b(`p`,null,`To install the latest version without prompts, use the following command in PowerShell:`,-1),E(r,{code:`Invoke-WebRequest "https://install.raweb.app/latest?" -OutFile "installer.exe"; Start-Process ".\\installer.exe" -ArgumentList "--express","--overwrite" -Wait; Remove-Item "installer.exe"
`}),E(g($),{severity:`caution`,title:`Caution`},{default:N(()=>[...t[7]||=[b(`p`,null,[w(`If RAWeb is already installed, installing with this option will replace the existing configuration and installed files. Resources, policies, and other data in `),b(`code`,null,`/App_Data`),w(` will be preserved.`)],-1)]]),_:1}),t[23]||=f(`<h4>Supported parameters</h4><p>You can also specify additional parameters when running the installer. These parameters allow you to customize the installation process, which is especially useful for non-interactive installations.</p><table><thead><tr><th>Option</th><th>Description</th></tr></thead><tbody><tr><td><code>--website &lt;name&gt;</code>, <br><code>-WebSite &lt;name&gt;</code></td><td>Specify the IIS web site that should serve RAWeb.</td></tr><tr><td><code>--virtual-path &lt;path&gt;</code>, <br><code>-VirtualPath &lt;path&gt;</code></td><td>Specify the virtual path within that IIS web site.</td></tr><tr><td><code>--install-dir &lt;path&gt;</code>, <br><code>-InstallDir &lt;path&gt;</code></td><td>Specify where the software files will be stored. RAWeb’s application data will be stored in this directory.</td></tr><tr><td><code>--option &lt;id&gt;=&lt;value&gt;</code></td><td>Specify one option declared in <code>setup.json</code>. Repeat for more than one.</td></tr><tr><td><code>--express</code>, <br><code>-Express</code>, <br><code>-AcceptAll</code></td><td>Advance past a page automatically once it has a valid value.</td></tr><tr><td><code>--overwrite</code>, <br><code>-Overwrite</code></td><td>Bypass warnings about replacing or losing existing data (<code>InstallPage</code>).</td></tr><tr><td><code>--no-welcome</code></td><td>Skip the welcome page. The installer will automatically relaunch with administrator privileges.</td></tr><tr><td><code>--autoclose &lt;always|success|never&gt;</code></td><td>Close the window on its own once installation finishes (<code>InstallPage</code>). Defaults to <code>never</code>.</td></tr><tr><td><code>--no-gui</code></td><td>Run entirely in the console instead of showing the wizard window. You must specify all options that should not take default values.</td></tr></tbody></table><h3 id="install-unreleased-features">Install unreleased features</h3><p>To install the latest version of the RAWeb, including features that may not have been released, follow these steps:</p><ol><li>Download the <a href="https://github.com/kimmknight/raweb/archive/master.zip" target="_blank" rel="noopener noreferrer">latest RAWeb repository zip file</a>.</li><li>Download the multi-version installer <code>.exe</code> file from <a href="https://github.com/kimmknight/raweb/releases/tag/v2026.07.14.4" target="_blank" rel="noopener noreferrer">the latest release on GitHub</a>.</li><li>Run the multi-version installer to start the installer.</li><li>On the version selection page, provide the path to the RAWeb respository zip file.</li><li>Continue with the remaining steps of the installation wizard.</li></ol>`,6),E(g($),{severity:`caution`,title:`Unstable code`},{default:N(()=>[...t[8]||=[w(` Unreleased versions may contain unstable or experimental code that has not been fully tested. Use these versions at your own risk. `,-1)]]),_:1}),E(g($),{title:`Note`},{default:N(()=>[...t[9]||=[w(` Unreleased versions are not pre-built. Therefore, they require the .NET SDK to build the application before installation. `,-1),b(`p`,null,`If you do not already have the .NET SDK installed, the setup script will download a temporary copy of the correct .NET SDK version.`,-1)]]),_:1}),t[24]||=f(`<h3 id="manual-installation-in-iis">Manual installation in IIS</h3><p><em>If you need to control user or group access to resources, want to configure RAWeb policies (application settings) via the web app, or plan to add RemoteApps and Desktops as a Workspace in the Windows App:</em></p><ol><li>Download and extract the latest pre-built RAWeb zip file from <a href="https://github.com/kimmknight/raweb/releases/latest" target="_blank" rel="noopener noreferrer">the latest release</a>.</li><li>Extract the contents of the zip file to a folder in your IIS website’s directory (default is <code>C:\\inetpub\\wwwroot</code>)</li><li>In IIS Manager, create a new application pool with the name <strong>raweb</strong> (all lowercase). Use <strong>.NET CLR Version v4.0.30319</strong> with <strong>Integrated</strong> pipeline mode.</li><li>In IIS, convert the folder to an application. Use the <strong>raweb</strong> application pool.</li><li>At the application level, edit Anonymous Authentication to use the application pool identity (raweb) instead of IUSR.</li><li>At the application level, enable Windows Authentication.</li><li>Disable permissions inheritance on the <code>RAWeb</code> directory. <ol><li>In <strong>IIS Manager</strong>, right click the application and choose <strong>Edit Permissions…</strong>.</li><li>Switch to the <strong>Security</strong> tab.</li><li>Click <strong>Advanced</strong>.</li><li>Click <strong>Disable inheritance</strong>.</li></ol></li><li>Update the permissions to the following:</li></ol><table><thead><tr><th>Type</th><th>Principal</th><th>Access</th><th>Applies to</th></tr></thead><tbody><tr><td>Allow</td><td>SYSTEM</td><td>Full Control</td><td>This folder, subfolders and files</td></tr><tr><td>Allow</td><td>Administrators</td><td>Full Control</td><td>This folder, subfolders and files</td></tr><tr><td>Allow</td><td>IIS AppPool\\raweb</td><td>Read</td><td>This folder, subfolders and files</td></tr></tbody></table><ol start="9"><li>Grant modify access to the <code>App_Data</code> folder for <strong>IIS AppPool\\raweb</strong>: <ol><li>Under the application in IIS Manager, right click <strong>App_Data</strong> and choose <strong>Edit Permissions…</strong>.</li><li>Switch to the <strong>Security</strong> tab.</li><li>Click <strong>Edit</strong>.</li><li>Select <strong>raweb</strong> and the check <strong>Modify</strong> in the <strong>Allow column</strong>. Click <strong>OK</strong>.</li></ol></li><li>Grant read access to <code>App_Data\\resources</code> for <strong>Users</strong>. You may need to create the <code>resources</code> folder if it does not already exist.</li><li>Install the management service: <ol><li>Launch <code>rawebmgmtsvc.exe</code> from the extracted zip file.</li><li>When asked if you want to install the service, type <strong>Y</strong> and press enter.</li><li>For the name of the IIS application pool, type <strong>raweb</strong> and press enter.</li><li>For the question about additional SIDs, leave it blank and press enter.</li><li>When asked what you want to call the service, press enter to use the default name.</li><li>You should see a message that the service was installed successfully. To uninstall the service, run <code>rawebmgmtsvc.exe</code> again.</li></ol></li></ol><h3 id="install-development-branches">Install development branches</h3><p>To install a specific development branch of RAWeb, follow these steps:</p><ol><li>Determine the branch you want to install. You can view work-in-progress branches on the <a href="https://github.com/kimmknight/raweb/pulls" target="_blank" rel="noopener noreferrer">pull requests page</a>. Branches are in the format <code>&lt;owner&gt;/&lt;branch&gt;</code>. For example: <code>kimmknight/branch-name</code> or <code>jackbuehner/branch-name</code>.</li><li>Download the multi-version installer <code>.exe</code> file from <a href="https://github.com/kimmknight/raweb/releases/tag/v2026.07.14.4" target="_blank" rel="noopener noreferrer">the latest release on GitHub</a>.</li><li>Run the multi-version installer as an administrator to start the installer.</li><li>Click <strong>Continue</strong> to go to the version selection page.</li><li>On the version selection page, enable the <strong>Show unreleased versions</strong> option.</li><li>Select the desired unreleased version from the list, and then click <strong>Next</strong>.</li><li>Continue with the remaining steps of the installation wizard.</li></ol>`,8),E(g($),{severity:`caution`,title:`Unstable code`},{default:N(()=>[...t[10]||=[w(` Unreleased versions may contain unstable or experimental code that has not been fully tested. Use these versions at your own risk. `,-1)]]),_:1}),E(g($),{title:`Note`},{default:N(()=>[...t[11]||=[w(` Unreleased versions are not always pre-built. Therefore, they require the .NET SDK to build the application before installation. `,-1),b(`p`,null,`If you do not already have the .NET SDK installed, the setup script will download a temporary copy of the correct .NET SDK version.`,-1)]]),_:1})])}}},et=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/update-available-BTH1MGIF.webp`,tt=e({default:()=>it,title:()=>rt}),nt={class:`markdown-body`},rt=`Check for updates`,it={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Check for updates`}}),(e,t)=>(z(),v(`div`,nt,[...t[0]||=[b(`p`,null,`If you are signed in to RAWeb as an administrator, RAWeb will compare the current version of RAWeb with the latest full release available on RAWeb’s GitHub releases page. RAWeb only checks for the latest available version; no information about your RAWeb installation is transmitted to GitHub.`,-1),b(`p`,null,`If a newer version of RAWeb is available, RAWeb will display a notice in the top-right corner of the titlebar. Click the notice to view the release notes for the latest version, which usually includes installation instructions.`,-1),b(`p`,null,[w(`To see the current version of RAWeb Server and the RAWeb app, open the RAWeb app, go to the `),b(`strong`,null,`Settings`),w(` page, and scroll down to the `),b(`strong`,null,`About`),w(` section.`)],-1),b(`img`,{src:et,alt:`Screenshot showing the update available notice`,class:`screenshot`,width:`800`,height:`342`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1)]]))}},at=e({default:()=>ut,nav_title:()=>ct,redirects:()=>lt,title:()=>st}),ot={class:`markdown-body`},st=`$t{{ policies.App.Alerts.SignedInUser.title }}`,ct=`User and group folders`,lt=[`policies/App.Alerts.SignedInUser`],ut={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.Alerts.SignedInUser.title }}`,nav_title:`User and group folders`,redirects:[`policies/App.Alerts.SignedInUser`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,ot,[E(n,{translationKeyPrefix:`policies.App.Alerts.SignedInUser`,open:``})])}}},dt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/windows-radc-blocked-DAgLB_-p.webp`,ft=e({default:()=>_t,nav_title:()=>ht,redirects:()=>gt,title:()=>mt}),pt={class:`markdown-body`},mt=`$t{{ policies.WorkspaceAuth.Block.title }}`,ht=`Block workspace authentication`,gt=[`policies/WorkspaceAuth.Block`],_t={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.WorkspaceAuth.Block.title }}`,nav_title:`Block workspace authentication`,redirects:[`policies/WorkspaceAuth.Block`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`);return z(),v(`div`,pt,[t[3]||=b(`p`,null,`Enable this policy to prevent workspace clients (such as Windows App) from authenticating to RAWeb. When enabled, users will be unable to add RAWeb’s resources to workspace clients or refresh them if they have already been added.`,-1),b(`p`,null,[t[1]||=w(`This policy is useful if you want to require multi-factor authentication (MFA) for all users accessing RAWeb’s resources. Workspace clients do not support MFA, so they must be blocked. For more information about using MFA with RAWeb, see `,-1),E(n,{to:`/docs/security/mfa`},{default:N(()=>[...t[0]||=[w(`Enable multi-factor authentication (MFA) for the web app`,-1)]]),_:1}),t[2]||=w(`.`,-1)]),E(r,{translationKeyPrefix:`policies.WorkspaceAuth.Block`}),t[4]||=b(`p`,null,`When this policy is enabled, the workspace URL section of the RAWeb settings page will be hidden.`,-1),t[5]||=b(`p`,null,`When this policy is enabled, users will see an error message after attempting to authenticate via a workspace client. The error message will be a generic error message.`,-1),t[6]||=b(`p`,null,[w(`For example, on Windows, users may see the following error message:`),b(`br`),b(`img`,{width:`580`,src:dt,height:`515`,xmlns:`http://www.w3.org/1999/xhtml`})],-1)])}}},vt=e({default:()=>Ct,nav_title:()=>xt,redirects:()=>St,title:()=>bt}),yt={class:`markdown-body`},bt=`$t{{ policies.RegistryApps.Enabled.title }}`,xt=`Centralized publishing (registry)`,St=[`policies/RegistryApps.Enabled`],Ct={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.RegistryApps.Enabled.title }}`,nav_title:`Centralized publishing (registry)`,redirects:[`policies/RegistryApps.Enabled`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`);return z(),v(`div`,yt,[t[3]||=b(`p`,null,`Enable this policy to store published RemoteApps and desktops in their own collection in the registry. If you have RAWeb and RDWeb running on the same server or multiple installations of RAWeb, enabling the policy ensures that visibility settings for RemoteApps and desktops do not conflict between the installations.`,-1),t[4]||=b(`p`,null,`This policy defaults to enabled, but older versions of RAWeb may have it disabled by default. If you are upgrading from an older version of RAWeb, you must enable this policy manually.`,-1),t[5]||=b(`p`,null,`This policy must be enabled for RDP file property customizations to be available.`,-1),t[6]||=b(`p`,null,`The TSWebAccess option in RemoteApp Tool only works when this policy is disabled.`,-1),t[7]||=b(`p`,null,`The option to show the system desktop in the web interface and in Workspace clients is only available when this policy is enabled.`,-1),b(`p`,null,[t[1]||=w(`For instructions on managing published RemoteApps and desktops, see `,-1),E(n,{to:`/docs/publish-resources/`},{default:N(()=>[...t[0]||=[w(`Publish RemoteApps and Desktops`,-1)]]),_:1}),t[2]||=w(`.`,-1)]),E(r,{translationKeyPrefix:`policies.RegistryApps.Enabled`,open:``})])}}},wt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/sign-in-password-expired-AcEGZZMI.webp`,Tt=e({default:()=>At,nav_title:()=>Ot,redirects:()=>kt,title:()=>Dt}),Et={class:`markdown-body`},Dt=`$t{{ policies.PasswordChange.Enabled.title }}`,Ot=`Change passwords via RAWeb`,kt=[`policies/PasswordChange.Enabled`],At={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.PasswordChange.Enabled.title }}`,nav_title:`Change passwords via RAWeb`,redirects:[`policies/PasswordChange.Enabled`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`),i=Q(`PolicyDetails`);return z(),v(`div`,Et,[E(r,{title:`Not an administrator?`,severity:`attention`},{default:N(()=>[b(`p`,null,[t[2]||=w(`Switch to the `,-1),E(n,{to:`/docs/authentication/change-password/`},{default:N(()=>[...t[0]||=[w(`user documentation`,-1)]]),_:1}),t[3]||=w(` for changing a password through RAWeb `,-1),E(n,{to:`/docs/authentication/change-password/`},{default:N(()=>[...t[1]||=[w(`here`,-1)]]),_:1}),t[4]||=w(`.`,-1)])]),_:1}),t[5]||=b(`p`,null,`RAWeb allows users to change their passwords directly through the web interface. This feature can be enabled or disabled based on your organization’s policies.`,-1),t[6]||=b(`p`,null,`Allowing password changes via RAWeb is particularly useful in environments where a user may have an expired password and is unable to sign in to RAWeb or connect to remote resources until they update their password.`,-1),E(i,{translationKeyPrefix:`policies.PasswordChange.Enabled`}),t[7]||=b(`h2`,null,`Accessing the password change feature`,-1),t[8]||=b(`p`,null,`When the password change feature is enabled, users will see the password change option in the following locations:`,-1),t[9]||=b(`h3`,null,`Profile menu`,-1),t[10]||=b(`p`,null,`Any signed in user can access the password change feature from their profile menu in the top-right corner of the RAWeb interface.`,-1),t[11]||=b(`img`,{width:`260`,src:`data:image/webp;base64,UklGRgwHAABXRUJQVlA4WAoAAAAIAAAAAwEAdwAAVlA4IA4GAACwJgCdASoEAXgAPzGWvFKnJaMhJnXp+OYmCelu3V/svHbf+6ATtU5nQsXk1d3k48Z065wF64/Ze921GlWg1DyhrST6JBkErJ8pvXtBLEgZgpMyd4hCYDS6oBwhP0lwiCiwSu2PzG9v+YR2V4lsjuxg413JwewALYrIz2KmL728B24G8gJ02zVaPlsmrGSJehA3AKESV1Q79PIEwXB+GCNabSAgveqfx+//LCO8oHHChMJuaaCxLPm9dJKgfyny/oBnrbJJ6OvAoQC66u6E2pony+GE/7QLJlUABkKjRVIS8zAEsJbK2yy/USNuD2bz4JF/2rtOVC02ES3SxFbLbKi/W8B5ninpGNC4URpVaupHErSYE+02SUCyz71UOTpf5A0DujeNjBQ1bdGZ7EWM7Mfx/Gm3eZAVYCZaAdkRhwAA/vBDD6uO1nzSe9B2iHDTXGPDFbPr7a6X/3q1g0VouFFXkbF8qYAVe1xrMza22DS93DSjbtWgo85Qa893RZ+zRyMHRhRA/tkEr9K+cZGIoowpGUGdhVbqm4oNdTxKRrgchYlqxReHxwXbQK0R4525NCanN8iJOwQF9KGj8B62M9DoYOFvNO54isSIjNh++UNtk2k66YN8FlYgOyMBlv+i5hh3rkAsFjZCbl/glicIaeuQeGbS1Z21zOjLKlhapS4h2uPrJSe+JTWFi03D0oEUUhYWC4Wokk/fDX7MgGsMgS5JX6QU/U9uUhM3tep/0ND2pW9JvPNHOlf5IB0sndc1Ymf8ENmbp9wcz+9Hl7NWO0cZjPOVjP4OWmtdo1eQB0Lo09FOIHUOZeUl0zfFyddUTJem7vR4RqesXzL/21p8hzJnNz8+4UgVTGKjoF4Q9s15JJUADnKlKJmPBpYm3k72F2sDf3JJJ1sNHkO9LZ6AKmx1duoUUy0tzbf5+jLHa60Pm+pcgrCHZYWAcKjPYPoTJau88uekoDh/CV0IsByzYlwnW4wI1uSUQiv0SkSNzzXkxOrO3h3PqhCvjBY/x3ErAQFp1h90QkUvdhB4tKqlRVf4WI1eq9HI8wFCJtCctiN/dJzuwuS1Ox858q41tGmQPhQVEBrEXtJ/ioZc/W/TLJpSTVMNMxnnpB6ogQ+8ph7yf0RUZ18To4SHEEZvOYp/xPjbeSKt15XErxW0Qm/V2+YOxkwpUou93Hk5CifiVI8dpVGudORh7Bc/DkamyUSCsOZLW7Yk/uuKjnRpEG0fqhkD4PkVbC8nwTuxnJU9hC5LqEpZUIz+RcvnAHVUAjwp7aP1vZrEbQa96eYb2vGHI9gtnqvxHCvDASuQLvPpOSfZWwIAHzIez3DgMAyOu62mPXB9bzlTsrH3cpDf+KNEKk0GHvh/gsySlpeA1r7eN7vRLXfxI2XIqK1ZdzC3sP8xuAx/dWsrSs/6KP9mY8PH0jKLrOFfkiGJu1NfVpsMXV3aQNRDOtPcyN9HkGh2hWEdnGClA9Onlvcsi7jxIrVHmp1swGIolFn1GeGhNYsTt/3meJ2Gqt5++iCA3HVSpc1m0ThSAuWXcHTu9Zmt0Hgy9FRMSdqn6SC7iE8j4tPAxH4YHIwoSoR/GVd7BsWEwHD+W7qpyxq5GhFztH7q9sIrUOLq7YweLG0W3zr2FKj7Anr7bafviQV1cwgO2V8uaG81PV8LdFIHsBdXwCxKtp+q+GqKiQ1s4JN5HkFqywwBXHJaG66iyEP3bTDe8Mc0ffu7bP4P0/DtCcd9ExDHs1hs+1marD1195vBfyGt0dTlnlCSSMNRKtLOQR3vo10cSqqZ6jPuYeLy91Dd5390KJnBSayredFWfr0aNuAGKMAeqUTGbJ46lvPyoLg5/ZCebnn5gV/Cpvqe3gvoqJv+/Y6zKnjmwwhHjaxbNGgFENpn88lCV6vRUGqnoRMesxpzX0l9c9r8r3qUSyKyVNHXvqpssLQOeGrBs+wuajDVLPWEBD1smrkmEHM1nPRAtEGL0N6Mlb88aFDb/2cKShoRunSEKr4iHQXmceUn/nIB0vbkm1WIix7rl9vF1OHqdorAzLFaVK0AAABEtKGA0GPu8AAAAEVYSUbYAAAASUkqAAgAAAAGABIBAwABAAAAAQAAABoBBQABAAAAVgAAABsBBQABAAAAXgAAACgBAwABAAAAAgAAADEBAgARAAAAZgAAAGmHBAABAAAAeAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAABQAAkAcABAAAADAyMzABoAMAAQAAAAEAAAACoAQAAQAAAAQBAAADoAQAAQAAAHgAAAAFoAQAAQAAALoAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAA`,height:`120`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[12]||=b(`h3`,null,`Sign in`,-1),t[13]||=b(`p`,null,`If a user’s password has expired or an administrator has chosen to force a password change, they will be prompted to change their password directly from the sign-in screen.`,-1),t[14]||=b(`img`,{width:`504`,src:wt,height:`518`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1)])}}},jt=e({default:()=>It,nav_title:()=>Pt,redirects:()=>Ft,title:()=>Nt}),Mt={class:`markdown-body`},Nt=`$t{{ policies.App.CombineTerminalServersModeEnabled.title }}`,Pt=`Combine alike apps`,Ft=[`policies/App.CombineTerminalServersModeEnabled`],It={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.CombineTerminalServersModeEnabled.title }}`,nav_title:`Combine alike apps`,redirects:[`policies/App.CombineTerminalServersModeEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Mt,[E(n,{translationKeyPrefix:`policies.App.CombineTerminalServersModeEnabled`,open:``}),t[0]||=f(`<h1>How apps are matched</h1><p>Two RemoteApps are treated as the same app when they have the same name and run the same program with the same command-line arguments. Their other RDP settings can be different.</p><p>When comparing program locations, the drive letter is ignored. If the location contains a <code>Program Files</code> or <code>Program Files (x86)</code> folder, only the part after that folder is compared. For example, <code>C:\\Program Files\\Vendor\\App.exe</code> and <code>D:\\Program Files (x86)\\Vendor\\App.exe</code> are the same program.</p><p>The icon and file type associations of a combined app come from only one of the matching apps. Connecting to a server always uses that server’s own settings. Desktops are never combined.</p>`,4)])}}},Lt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/70185ca9-b89e-4137-b381-262960d102c0-DTgiFvTd.png`,Rt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/664409eb-6939-4101-a025-e07ea9ed141b-a1NswxUH.png`,zt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/edbfce9f-c9df-4c52-b353-9efaf027c639-DoypYOPV.png`,Bt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/21a8dc0c-b148-4512-9901-93408de26f5e-BKXRSbPs.png`,Vt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/7528f048-07d8-420a-bc1d-7a16d93a39d3-B7VTEgC6.png`,Ht=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/3afa8501-6057-433c-94a8-6b7cb6e26397-DcoSlUs8.png`,Ut=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/iis-application-settings-5TEUsPqX.png`,Wt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/iis-application-settings-add-DLHYjVCl.png`,Gt=e({default:()=>Xt,nav_title:()=>Jt,redirects:()=>Yt,title:()=>qt}),Kt={class:`markdown-body`},qt=`Configure hosting server and terminal server aliases`,Jt=`Configure aliases`,Yt=[`policies/TerminalServerAliases`],Xt={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Configure hosting server and terminal server aliases`,nav_title:`Configure aliases`,redirects:[`policies/TerminalServerAliases`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Kt,[t[0]||=f(`<p>If you want to customize the name of the hosting server that appears in RAWeb or any of the remote desktop clients, or you want to customize the names of the terminal servers for your remote apps and desktops, follow the instructions after the example section.</p><h1>Example (before and after)</h1><p><em>Using <code>&lt;add key=&quot;TerminalServerAliases&quot; value=&quot;WIN-SGPBICA0161=Win-RemoteApp;&quot; /&gt;</code></em></p><table><thead><tr><th>Before</th><th>After</th></tr></thead><tbody><tr><td><img src="`+Lt+`" alt="image"></td><td><img src="`+Rt+`" alt="image"></td></tr><tr><td><img src="`+zt+`" alt="image"></td><td><img src="`+Bt+`" alt="image"></td></tr><tr><td><img src="`+Vt+`" alt="image"></td><td><img src="`+Ht+`" alt="image"></td></tr></tbody></table><h1>Method 1: RAWeb web interface</h1><ol><li>Sign in to the web interface with an account that is a member of the Local Administrators group.</li><li>On the left navigation rail, click the <strong>Settings</strong> button. Then, switch to the <strong>Policies</strong> tab.</li><li>Click <strong>Configure aliases for terminal servers</strong>.</li><li>In the dialog, set the <strong>State</strong> to <strong>Enabled</strong>. Under <strong>Options</strong>, click <strong>Add</strong> to add a new alias. For <strong>Key</strong>, specify the name of the server. For <strong>value</strong>, specify the alias you want to use. Click <strong>OK</strong> to save the alias(es).</li></ol>`,6),E(n,{translationKeyPrefix:`policies.TerminalServerAliases`}),t[1]||=b(`h1`,null,`Method 2: IIS Manager`,-1),t[2]||=b(`ol`,null,[b(`li`,null,[w(`Once RAWeb is installed, open `),b(`strong`,null,`IIS Manager`),w(` and expand the tree in the `),b(`strong`,null,`Connections pane`),w(` on the left side until you can see the `),b(`strong`,null,`RAWeb`),w(` application. The default name is `),b(`strong`,null,`RAWeb`),w(`, but it may have a different name if you performed a manual installation to a different folder. Click on the `),b(`strong`,null,`RAWeb`),w(` application.`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Features View`),w(`, double click `),b(`strong`,null,`Application Settings`),w(),b(`br`),b(`img`,{width:`860`,src:Ut,height:`471`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Actions pane`),w(`, click `),b(`strong`,null,`Add`),w(` to open the `),b(`strong`,null,`Add Application Setting`),w(` dialog. `),b(`br`),b(`img`,{width:`860`,src:Wt,height:`471`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Specify the properties. For `),b(`strong`,null,`Name`),w(`, use `),b(`em`,null,`TerminalServerAliases`),w(`. For `),b(`strong`,null,`Value`),w(`, specify the aliases with the format `),b(`em`,null,`ServerName1=Alias 1;`),w(`. You can specify multiple aliases separated by semicolons. When you are finished, click `),b(`strong`,null,`OK`),w(`.`)])],-1),t[3]||=f(`<h1>Method 3. Directly edit <code>appSettings.config</code>.</h1><ol><li>Open <strong>File Explorer</strong> and navigate to the RAWeb directory. The default installation directory is <code>C:\\Program Files\\RAWeb\\Default Web Site\\RAWeb\\&lt;version&gt;</code>.</li><li>Navigate to <code>App_Data</code>.</li><li>Open <code>appSettings.config</code> in a text editor.</li><li>Inside the <code>appSettings</code> element, add: <code>&lt;add key=&quot;TerminalServerAliases&quot; value=&quot;&quot; /&gt;</code></li><li>Edit the value attribute to specify the aliases. You can specify aliases with the format <em>ServerName1=Alias 1;ServerName2=Alias 2;</em>.</li><li>Save the file.</li></ol>`,2)])}}},Zt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/rdpFile-method-BhPEwO9q.webp`,Qt=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/no-connection-method-CurJzOdQ.webp`,$t=e({default:()=>an,nav_title:()=>nn,redirects:()=>rn,title:()=>tn}),en={class:`markdown-body`},tn=`$t{{ policies.App.ConnectionMethod.RdpFileDownload.Enabled.title }}`,nn=`RDP file connection method`,rn=[`policies/App.ConnectionMethod.RdpFileDownload.Enabled`],an={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.ConnectionMethod.RdpFileDownload.Enabled.title }}`,nav_title:`RDP file connection method`,redirects:[`policies/App.ConnectionMethod.RdpFileDownload.Enabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,en,[t[0]||=b(`p`,null,`This policy controls whether the option to download an RDP file is available to users when connecting to resources.`,-1),t[1]||=b(`img`,{width:`400`,src:Zt,height:`210`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[2]||=b(`p`,null,`When enabled, users will see a “Download RDP File” button in the connection dialog, allowing them to download an RDP file configured to connect to the selected resource. Users can then use this file with their preferred RDP client application.`,-1),t[3]||=b(`p`,null,`When disabled, the “Download RDP File” option will not be shown, preventing users from downloading RDP files for resource connections.`,-1),t[4]||=b(`p`,null,`If no connection methods are enabled, users will be unable to connect to resources via the web app. Instead, they will see the following dialog:`,-1),t[5]||=b(`img`,{width:`400`,src:Qt,height:`185`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(n,{translationKeyPrefix:`policies.App.ConnectionMethod.RdpFileDownload.Enabled`})])}}},on=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/rdpProtocolUri-method-DqGWt4_i.webp`,sn=e({default:()=>fn,nav_title:()=>un,redirects:()=>dn,title:()=>ln}),cn={class:`markdown-body`},ln=`$t{{ policies.App.ConnectionMethod.RdpProtocol.Enabled.title }}`,un=`RDP URI connection method`,dn=[`policies/App.ConnectionMethod.RdpProtocol.Enabled`],fn={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.ConnectionMethod.RdpProtocol.Enabled.title }}`,nav_title:`RDP URI connection method`,redirects:[`policies/App.ConnectionMethod.RdpProtocol.Enabled`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`);return z(),v(`div`,cn,[t[3]||=b(`p`,null,`This policy controls whether the option to launch a resource via its rdp:// URI is available to users when connecting to resources.`,-1),t[4]||=b(`img`,{width:`400`,src:on,height:`210`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[5]||=b(`p`,null,`When enabled, users will see a “Launch via rdp://” button in the connection dialog, allowing them to directly launch a resource without downloading it first. On supported systems, this will open the resource in the user’s default RDP client application.`,-1),b(`p`,null,[t[1]||=w(`Refer to the `,-1),E(n,{to:`/docs/connection-methods/#additional-software-for-rdp-protocol-uris`},{default:N(()=>[...t[0]||=[w(`additional software table`,-1)]]),_:1}),t[2]||=w(` to learn which additional software is required for rdp:// URIs on each major platform.`,-1)]),t[6]||=b(`p`,null,`When disabled, the “Launch via rdp://” option will not be shown.`,-1),t[7]||=b(`p`,null,`If no connection methods are enabled, users will be unable to connect to resources via the web app. Instead, they will see the following dialog:`,-1),t[8]||=b(`img`,{width:`400`,src:Qt,height:`185`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(r,{translationKeyPrefix:`policies.App.ConnectionMethod.RdpProtocol.Enabled`})])}}},pn=e({default:()=>vn,nav_title:()=>gn,redirects:()=>_n,title:()=>hn}),mn={class:`markdown-body`},hn=`$t{{ policies.App.OpenConnectionsInNewWindowEnabled.title }}`,gn=`Open connections in new window`,_n=[`policies/App.OpenConnectionsInNewWindowEnabled`],vn={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.OpenConnectionsInNewWindowEnabled.title }}`,nav_title:`Open connections in new window`,redirects:[`policies/App.OpenConnectionsInNewWindowEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,mn,[E(n,{translationKeyPrefix:`policies.App.OpenConnectionsInNewWindowEnabled`,open:``})])}}},yn=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/duo-auth-flow-BM7wueUI.webp`,bn=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/catalog-2bmucMsX.webp`,xn=e({default:()=>En,nav_title:()=>wn,redirects:()=>Tn,title:()=>Cn}),Sn={class:`markdown-body`},Cn=`$t{{ policies.App.Auth.MFA.Duo.title }}`,wn=`Duo Universal Prompt`,Tn=[`policies/App.Auth.MFA.Duo`],En={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.Auth.MFA.Duo.title }}`,nav_title:`Duo Universal Prompt`,redirects:[`policies/App.Auth.MFA.Duo`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`),i=Q(`InfoBar`);return z(),v(`div`,Sn,[t[5]||=b(`p`,null,`Enable this policy to require users to provide a second factor of authentication via Duo Security’s Universal Prompt when signing in to RAWeb.`,-1),b(`p`,null,[t[1]||=w(`For alternative providers and MFA caveats, see `,-1),E(n,{to:`/docs/security/mfa`},{default:N(()=>[...t[0]||=[w(`Enable multi-factor authentication (MFA) for the web app`,-1)]]),_:1}),t[2]||=w(`.`,-1)]),E(r,{translationKeyPrefix:`policies.App.Auth.MFA.Duo`}),t[6]||=f(`<p>Jump to a section:</p><ul><li><a href="docs/policies/duo-mfa/#auth-flow">Authentication flow</a></li><li><a href="docs/policies/duo-mfa/#about-duo">About Duo Security</a></li><li><a href="docs/policies/duo-mfa/#create-duo-app">Create RAWeb application in Duo</a></li><li><a href="docs/policies/duo-mfa/#configure-integration">Configure RAWeb to use Duo</a></li><li><a href="docs/policies/duo-mfa/#exclude-accounts">Exclude specific accounts from Duo MFA</a></li></ul><h2 id="auth-flow">Authentication flow</h2><p>When a user signs in to RAWeb with the Duo MFA policy enabled, the following flow occurs:</p><ol><li>The user enters their username and password in RAWeb’s sign-in form.</li><li>RAWeb verifies that the username and password are correct.</li><li>RAWeb updates its cache of the user’s details (if the user cache is enabled).</li><li>RAWeb checks if a Duo MFA policy is configured for the user’s domain. If no policy is found or the user’s account is excluded, the user is signed in without further prompts.</li><li>RAWeb instructs the web client to load Duo’s Universal Prompt.</li><li>The user selects their preferred second factor method in the Duo Universal Prompt and completes the authentication. If the user has not yet enrolled in Duo, they will be prompted to enroll up to two authentication factors.</li><li>Duo redirects to RAWeb.</li><li>If RAWeb receives a successful authentication response from Duo, the user is signed in to RAWeb. If the response indicates a failure or is missing, the sign-in attempt is rejected.</li></ol>`,5),t[7]||=b(`img`,{width:`500`,src:yn,height:`574`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[8]||=f(`<h2 id="about-duo">About Duo Security</h2><p><a href="https://duo.com/" target="_blank" rel="noopener noreferrer">Duo</a> provides <a href="https://duo.com/product/multi-factor-authentication-mfa" target="_blank" rel="noopener noreferrer">multi-factor authentication services</a> for a variety of applications and services. RAWeb integrates with Duo via the Duo Universal Prompt, which provides an interface for users to select their preferred second factor method during authentication.</p><p>Duo provides a free tier for up to 10 users. Larger teams can choose from several paid plans based on their needs. See <a href="https://duo.com/pricing" target="_blank" rel="noopener noreferrer">Duo’s pricing page</a> for more information. RAWeb’s integration only requires the MFA feature, which is included in all plans.</p><h2 id="create-duo-app">Create RAWeb application in Duo</h2>`,4),t[9]||=b(`ol`,null,[b(`li`,null,[w(`Sign in to `),b(`a`,{href:`https://admin.duosecurity.com/`,target:`_blank`,rel:`noopener noreferrer`},`admin.duosecurity.com`),w(` with your Duo account’s admin credentials. `),b(`ul`,null,[b(`li`,null,[w(`If you do not have an account, you can start a free trial at `),b(`a`,{href:`https://signup.duo.com/`,target:`_blank`,rel:`noopener noreferrer`},`signup.duo.com`),w(`. The trial will automatically switch to the free tier after 30 days.`)])])]),b(`li`,null,[w(`From the home page, click `),b(`strong`,null,`Add new…`),w(` and choose `),b(`strong`,null,`Application`),w(`.`),b(`br`),b(`img`,{width:`200`,src:`data:image/webp;base64,UklGRkQLAABXRUJQVlA4WAoAAAAIAAAAWgEAGAEAVlA4IEYKAABQTgCdASpbARkBPzGSvFSnJSghopUrYQYmCc3cLlIcwvL3umr5n3nOW3aD9IH+T3d3PA/gBrQHogdNZkR/k7a18twQdpfVT32+rzPxwBdYNqxK1vC9alg/of0P6H9D+h/Q/of0P5uZQAbNfWuvJtrJLoZK8diwF0TF3ZRso2KqhXQ/IMz7YWZRmuCRuxnou3tR6h7g7sfEOJW0l3+mSrNedwK8rqe1hwRPB4ELycvGZ2FQKMbSbYP6awqHxvW9PgwEaH1fwbqNLo9kcvaeySE8RIO5HcHjtiOZ8pK0ELeu/6rh1ks5IIfm7ylkDunB6IYvr68dQtvh4ZWaWHB8cjTz3IDdQATAc9QgdjDRI0svyNELzddHPY1P2iSEX1J4RmhppXj5ZfFDf03VE9uqK2dMUcGQJE0tneA3qE5R+DZalwrxJRI7gPPt2t51quEFZlPNNLsS91BF8ZAUnqsI4oxarg9NRso2O9I/2Ys3MM0RSN2M9I9aB43Yz0j1oHI08N471kSyyM+wDK4ErCp83/L98+evXr169evMvkwf7Yk2uWDHJRQ0594q1fECkTYcyo4qJma15UrVFz7iGds14+XOPYB8LK/cFsIoSWqKaI3jd2DgVrXkH53ZQyusA04Gq/CpQ2ov8kUJm7pne/y8wQ1IEPISDCBg/M4OTtLg2wke2ebinCKTfZ5uKcIpN9fbh5vllLoMTVoFPR9cS4D2LxyqfQrEgoJ2AGW1q/LgzJ5l7B6tQqFQxt7J5et6KXf0tOWkvKSEOFKNlGyjZQmzl2GhFPFM82GR3I7kdyH8QWw59w5c9h1Be5RuxnpHrQPG7GeketA8aue/gbkcAAD+/buQAAAKKfdVTKykvL2VNJRtixJyFe1s1ke61RZrYf+7O/93yAd+5f8yOtEeV38P2LfR8FzqLW8GwbgUWkL0eJCH+giCjMn/ylLvduDiOoNb18JPeZo2b8lcOTUeRufLFfvepxgBVr4eHN2V62iPuurTLP4jym+519jNGBSB/URYbSnen9pRgCCIpoZjHpsFtAo4saPxAkhyDgNQQ4GoWfI96Ws6lUWfcBpCgvLjREkVbTvGtcSvjHrK3UE5Xu4ekoJnDidA+MXlw5Og91wBFg7FWPpI/+uKqwp8Ej2rWnE45JtTlarD2kF68R/0zf4gWLPf6lCjA455MaIJAUk0laQHj5zKKPyRS5CEqmRpsQ2LCR2t8hc7MESqdmRP4n02kwgxAbsCNg5nZjMLyjWs5B8jf5PYQO9mRIHHgqhHXouCDg7yvYLcri+U+/FU2a96z+V77GvmelIqpzI86YTt2iC6JW5YDnv5QwjGWiB/XvRjF5JGxc9cKk1nXdx896THN+mtmNYBD9VLgAaO3YxKt28x+shFnSdFwXCuYOLNPNOmPhPizJkl0HzU+qvLnK+hqLXGB6vH5FiRKG7h3ygpRqF867i/C6mBzxnf+XEpaCelBCHjssykhmBt8YuzgdyaVN4JCy4hS5xYOM8RmIJWV+RdIlPUNA+5K39H0TbfNiQSib9twYCsJZXvCKRzC5z8NK2wptk1SziLwiZwIdgJMxBwZdG8Q3iOLyovOBoUcXrlLCMv7FgQ0xtFkHuWIyw8fzIYI4Ma9jW34SiT7knw3C9TJKhLzDoyvBvZZdbJL+MBpf8bRxOWZAG6T97iHpdRPZn6PSZUZ53G4H1NWiK+JeouwsB6WD07o2ows02qVBL8V5hF1/JVfjD1gGMRLyYnqb3nWcR3MUo/wbJ8fIXoCfyANu0i56Tiz42ApEN06qmBSHUIJrm0vomtaR3LkUmExzH4tLMRNJP2PvWUWSsDV4CYapHI0F9QS2VgnZhL8VyQ6twjRhX/Ii1sYqKiDKKXivWDWtb9gifxwxgKYsZxiIeong+Tf1Mm9v9UAHwJiRK9nhQi37dlPX5juxtbnQZHf6RzVpePdEf688JqKWTVZcX8HhzrCNpBquTfKLl3EmGmd8TzSTFJaDjZjpPnIzAI83tM5SORJppUH6LfUQh/3BBk02hQUUVdl5BJ0Wz21EAAEpqiVk7CC4f+1fMJEN9vyD8f9/yqz03eb1gm+pUnHXD2mHEHWr+3BWbkD526ffX2bkwF/GvGCnBWG43AlWepR1zls6J4DdwGWogDbZFVpqnmNV7G2Wn6aUydjJ4qmA0e8cwv3MiX2va2ZMqBIKBHvbzTlI8AL68No+9FeLd/oW3Cyv3+MbH9i3ePgrprCdY53a4GxeHFv88MAA2hj+MBJADcsnq5LEXEUhGFm8TTXNUct+8FkZIbt/hyYVrA/THy5ajjFA/LjsBkjyibBtkxzAABecv0SZ1w96UJ7qIzihVFPONais4ZvXXoLTF6tr15qDwUVgAgimLPc09MtmgCfn3Opc/DPtNUqrlZlxVGhT4IUPO3DfW6Gwd0tdJbnAWMSHun4RhBg7382T3bk+yrzLN12bb0oOuVP2Q7vSxfq7APrsA+uwD64eM8LkDB3j9Z510cppiCs1+/Juwo5u0PzYu0t2kjL1jMNuQMXb42G8l9TI3RzZe+/68ZAHq9U1snTRdHlJODwIZR0VoEemKOqxW3O1JHtnEnMZx86IPUtchHECg13AQm6XfDOLQDlrSAY0bThfKgJv5uiAasHnMOOatjF9zevJqHIY6jnoszJqc7sRNKcuTZbTYV04C+Azva6S3xzshqYw7SDcrP3J6uFQxBMaPHPZT2cNk0ER6Tiq/YTzwgRzxCu+vbZ0bNaNNC1ywaPAeam4Zy6ieh/UoOgBXuDv+YFRpt02kg83XKgqtUWKiJcO/Vuj3UaogPayULihcFItXBD9Xp9WshmktBbJMfSOwWgUjxH/22o9wTXvgVdQ7CHZKdUePr3ig58tP2WeNsCgGf+ryurKOkqu1GinrHiYQN+e29JDw9fF2jylNcli2JVcsZtSmzjrOUWqSgoSG3Q0YItfrOPbHoIKluS9+pTWuyiqNq54L4vEk0fvgQHteL8ZNCBM/af1h9k3+eXtONi8r3KgvTtFmdS7yvGD+xjvUuWyu+WDaNVXGU2yRfFi2QNJPUgttViCrIUPcqza5V/MIf/KmEPvDQkiav137jQAkJjr57opl9HjQVY/eFy7vUWm0h+TA9wxTwkAEFsIMFhIeOb91k0LlXxppNJKKZ9er8sfgh5HpGQflNlNa993nPuGphTF0FiQlUAVAbBCzQKr9uX4yLPyVaDYcFCo1LSouAA8qtiUPD3pY44R3pjSGJAIOD+wij88X2J0q3zVjg+kezWzZ2FInR2ZiMYBH75e7HXC9V1/bbGccIllyJxET/DnA4qdzPgpTFuxwxSCCrHtBfdEyC6CPKLsVULVNPbQ8MER8yC3V2AByvwnH1uEAgvUWK6zaRtp6JZQnrXQiuYEbDdIic8q7ANnerwAGl9XW3X14AADCElFe7VPj2IA/3wQIcatn5YWiLKufZBOa8rZWytRK/bUA42gUv6b03pvTem9agQFVkHRAFgRcOHhB9LAAAAEVYSUbYAAAASUkqAAgAAAAGABIBAwABAAAAAQAAABoBBQABAAAAVgAAABsBBQABAAAAXgAAACgBAwABAAAAAgAAADEBAgARAAAAZgAAAGmHBAABAAAAeAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAABQAAkAcABAAAADAyMzABoAMAAQAAAAEAAAACoAQAAQAAAFsBAAADoAQAAQAAABkBAAAFoAQAAQAAALoAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAA`,height:`162`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Find the `),b(`strong`,null,`Partner WebSDK`),w(` application in the catalog and click `),b(`strong`,null,`Add`),w(`.`),b(`br`),b(`img`,{width:`440`,src:bn,height:`317`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Basic Configuration`),w(` section, change the `),b(`strong`,null,`Application name`),w(` to RAWeb (or another name of your choice).`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Basic Configuration`),w(` section, set `),b(`strong`,null,`User access`),w(` to `),b(`strong`,null,`Enable for all users`),w(` (or another option of your choice).`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Universal Prompt`),w(` section, set `),b(`strong`,null,`Activate Universal Prompt`),w(` to `),b(`strong`,null,`Show new Universal Prompt`),w(`. RAWeb has not been tested with the classic prompt.`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Settings`),w(` section, set `),b(`strong`,null,`Voice greeting`),w(` to `),b(`em`,null,`Sign in to RAWeb`),w(` (or another greeting of your choice). This greeting will be played when users choose to authenticate via phone call.`)]),b(`li`,null,[w(`Click `),b(`strong`,null,`Save`),w(` to create the application.`)])],-1),t[10]||=f(`<h2 id="configure-integration">Configure RAWeb to use Duo</h2><ol><li>From the application’s page in Duo’s Admin panel, locate the <strong>Client ID</strong>, <strong>Client secret</strong>, and <strong>API hostname</strong> values in the <strong>Details</strong> section. You will need these values to configure RAWeb.</li><li>In RAWeb’s web interface, go to the <strong>Settings</strong> page and click the <strong>Policies</strong> tab.</li><li>Open the <strong>Configure Duo Universal Prompt multi-factor authentication (MFA)</strong> policy dialog.</li><li>Set the policy state to <strong>Enabled</strong>.</li><li>In the <strong>Options » Applications</strong> section, click <strong>Add new</strong>.</li><li>Enter the following values: <ul><li><strong>Client ID</strong>: Enter the client ID obtained from Duo.</li><li><strong>Client secret</strong>: Enter the client secret obtained from Duo.</li><li><strong>API hostname</strong>: Enter the API hostname obtained from Duo.</li><li><strong>Domains</strong>: Enter a comma-separated list of domains (e.g., <code>INTERNAL,TESTBOX,example.org</code>) for which this Duo configuration should be used. Use <code>*</code> to apply the connection to all domains. The domains specified here should match the domain part of the username used to sign in (e.g., for the username <code>INTERNAL\\alice</code>, the domain is <code>INTERNAL</code>). If a domain has a known FQDN (e.g., <code>example.org</code>), use it instead of the NetBIOS format domain (e.g. <code>EXAMPLE</code>).</li></ul></li><li>Click OK to save the policy.</li><li>Sign out of RAWeb and sign back in to test the configuration. After entering your credentials, you should be prompted to complete the second factor authentication via Duo’s Universal Prompt.</li></ol><p>If you need different Duo configurations for different domains, repeat steps 5-7 to add additional connections with the appropriate domains assigned to each Duo client ID, client secret, and API hostname.</p>`,3),E(i,null,{default:N(()=>[...t[3]||=[b(`p`,null,[w(`Wildcard domains (`),b(`code`,null,`*`),w(`) will match any domain not explicitly listed in other connections.`)],-1)]]),_:1}),t[11]||=f(`<h2 id="exclude-accounts">Exclude specific accounts from Duo MFA</h2><p>To exclude specific user accounts from being prompted for Duo MFA, you can add their usernames to the <strong>Excluded account usernames</strong> field in the Duo MFA policy dialog. Usernames should be specified in the format <code>DOMAIN\\username</code> or <code>domain.tld\\username</code>. For local accounts, use <code>.\\username</code> or <code>MACHINE_NAME\\username</code>, where <code>MACHINE_NAME</code> is the name of the computer.</p>`,2),E(i,{severity:`caution`,title:`Caution`},{default:N(()=>[...t[4]||=[w(` The username is case-sensitive and must match exactly the username used during sign-in. The domain part is case-insensitive. `,-1),b(`div`,{style:{"margin-top":`4px`}},null,-1),w(` RAWeb will automatically translate the username to the correct case based on the user's actual account information when they sign in. However, when adding usernames to the exclusion list, ensure that the case matches exactly. `,-1)]]),_:1}),t[12]||=f(`<ol><li>In RAWeb’s web interface, go to the <strong>Settings</strong> page and click the <strong>Policies</strong> tab.</li><li>Open the <strong>Configure Duo Universal Prompt multi-factor authentication (MFA)</strong> policy dialog.</li><li>In the <strong>Options » Excluded accounts</strong> section, click <strong>Add new</strong>.</li><li>Enter the username of a account to exclude in the format described above. To exclude multiple accounts, add each username as a separate entry.</li><li>Click OK to save the policy.</li><li>Sign out of RAWeb and sign back in with an excluded account to verify that the Duo MFA prompt is not shown.</li></ol>`,1)])}}},Dn=e({default:()=>Mn,nav_title:()=>An,redirects:()=>jn,title:()=>kn}),On={class:`markdown-body`},kn=`$t{{ policies.App.FavoritesEnabled.title }}`,An=`Favorites`,jn=[`policies/App.FavoritesEnabled`],Mn={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.FavoritesEnabled.title }}`,nav_title:`Favorites`,redirects:[`policies/App.FavoritesEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,On,[E(n,{translationKeyPrefix:`policies.App.FavoritesEnabled`,open:``})])}}},Nn=e({default:()=>Rn,nav_title:()=>In,redirects:()=>Ln,title:()=>Fn}),Pn={class:`markdown-body`},Fn=`$t{{ policies.App.FlatModeEnabled.title }}`,In=`Flatten folders`,Ln=[`policies/App.FlatModeEnabled`],Rn={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.FlatModeEnabled.title }}`,nav_title:`Flatten folders`,redirects:[`policies/App.FlatModeEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Pn,[E(n,{translationKeyPrefix:`policies.App.FlatModeEnabled`,open:``})])}}},zn=e({default:()=>Wn,nav_title:()=>Hn,redirects:()=>Un,title:()=>Vn}),Bn={class:`markdown-body`},Vn=`$t{{ policies.App.ForcedLanguage.title }}`,Hn=`Force UI language`,Un=[`policies/App.ForcedLanguage`],Wn={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.ForcedLanguage.title }}`,nav_title:`Force UI language`,redirects:[`policies/App.ForcedLanguage`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Bn,[t[0]||=f(`<p>By default, the RAWeb web client uses each user’s browser language preference to determine which language to display the interface in. This policy overrides that preference and forces all users to see the interface in a specific language.</p><h2>Language codes</h2><p>The language must be specified as a <a href="https://en.wikipedia.org/wiki/IETF_language_tag" target="_blank" rel="noopener noreferrer">BCP 47</a> language tag. Some examples:</p><table><thead><tr><th>Language</th><th>Code</th></tr></thead><tbody><tr><td>English (US)</td><td><code>en-US</code></td></tr><tr><td>English (UK)</td><td><code>en-GB</code></td></tr><tr><td>English (Australia)</td><td><code>en-AU</code></td></tr><tr><td>English (Canada)</td><td><code>en-CA</code></td></tr><tr><td>English (New Zealand)</td><td><code>en-NZ</code></td></tr><tr><td>Chinese (Simplified)</td><td><code>zh-CN</code></td></tr><tr><td>Spanish (Spain)</td><td><code>es-ES</code></td></tr></tbody></table><p>RAWeb ships with translation files for the languages listed above. If a forced language is specified that does not have a translation file, the interface will fall back to en-US English.</p><p>To add additional languages, please review <a href="https://github.com/kimmknight/raweb/blob/master/TRANSLATING.md" target="_blank" rel="noopener noreferrer">Translating RAWeb</a>.</p>`,6),E(n,{translationKeyPrefix:`policies.App.ForcedLanguage`,open:``})])}}},Gn=e({default:()=>Xn,nav_title:()=>Jn,redirects:()=>Yn,title:()=>qn}),Kn={class:`markdown-body`},qn=`$t{{ policies.RegistryApps.FullAddressOverride.title }}`,Jn=`Override full address`,Yn=[`policies/RegistryApps.FullAddressOverride`],Xn={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.RegistryApps.FullAddressOverride.title }}`,nav_title:`Override full address`,redirects:[`policies/RegistryApps.FullAddressOverride`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Kn,[E(n,{translationKeyPrefix:`policies.RegistryApps.FullAddressOverride`,open:``})])}}},Zn=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/strict-error-Bujm-zDU.webp`,Qn=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/skippable-error-GCKX9bXJ.webp`,$n=e({default:()=>ir,nav_title:()=>nr,redirects:()=>rr,title:()=>tr}),er={class:`markdown-body`},tr=`$t{{policies.GuacdWebClient.Security.AllowIgnoreGatewayCertErrors.title }}`,nr=`Gateway certificate errors`,rr=[`policies/GuacdWebClient.Security.AllowIgnoreGatewayCertErrors`],ir={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{policies.GuacdWebClient.Security.AllowIgnoreGatewayCertErrors.title }}`,nav_title:`Gateway certificate errors`,redirects:[`policies/GuacdWebClient.Security.AllowIgnoreGatewayCertErrors`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,er,[t[0]||=b(`p`,null,`By default, RAWeb will not allow connections to a gateway server if the server’s SSL certificate is untrusted. This policy controls whether users can ignore gateway certificate errors when connecting via the web client.`,-1),t[1]||=b(`p`,null,`When users cannot ignore gateway certificate errors, they will see a message similar to the following when attempting to connect to a gateway server with an untrusted SSL certificate:`,-1),t[2]||=b(`img`,{src:Zn,width:`400`,alt:`Gateway certificate error`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`521`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[3]||=b(`p`,null,`When users can ignore gateway certificate errors, they will see a message similar to the following when attempting to connect to a gateway server with an untrusted SSL certificate:`,-1),t[4]||=b(`img`,{src:Qn,width:`400`,alt:`Gateway certificate error`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`489`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(n,{translationKeyPrefix:`policies.GuacdWebClient.Security.AllowIgnoreGatewayCertErrors`,open:``})])}}},ar=e({default:()=>ur,nav_title:()=>cr,redirects:()=>lr,title:()=>sr}),or={class:`markdown-body`},sr=`$t{{ policies.App.HidePortsEnabled.title }}`,cr=`Hide ports`,lr=[`policies/App.HidePortsEnabled`],ur={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.HidePortsEnabled.title }}`,nav_title:`Hide ports`,redirects:[`policies/App.HidePortsEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,or,[E(n,{translationKeyPrefix:`policies.App.HidePortsEnabled`,open:``})])}}},dr=e({default:()=>gr,nav_title:()=>mr,redirects:()=>hr,title:()=>pr}),fr={class:`markdown-body`},pr=`$t{{ policies.App.IconBackgroundsEnabled.title }}`,mr=`Icon backgrounds`,hr=[`policies/App.IconBackgroundsEnabled`],gr={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.IconBackgroundsEnabled.title }}`,nav_title:`Icon backgrounds`,redirects:[`policies/App.IconBackgroundsEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,fr,[E(n,{translationKeyPrefix:`policies.App.IconBackgroundsEnabled`,open:``})])}}},_r=e({default:()=>Sr,nav_title:()=>br,redirects:()=>xr,title:()=>yr}),vr={class:`markdown-body`},yr=`$t{{ policies.RegistryApps.AdditionalProperties.title }}`,br=`Additional RemoteApp properties`,xr=[`policies/RegistryApps.AdditionalProperties`],Sr={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.RegistryApps.AdditionalProperties.title }}`,nav_title:`Additional RemoteApp properties`,redirects:[`policies/RegistryApps.AdditionalProperties`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`);return z(),v(`div`,vr,[b(`p`,null,[t[1]||=w(`RAWeb has the ability to inject administrator-specified `,-1),t[2]||=b(`a`,{href:`https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/clients/rdp-files`,target:`_blank`,rel:`noopener noreferrer`},`RDP file properties`,-1),t[3]||=w(` into all RDP files served by RAWeb. To edit the RDP file properties for a specific resource, see `,-1),E(n,{to:`/docs/publish-resources/#manage-rdp-file-properties`},{default:N(()=>[...t[0]||=[w(`Customize individual RDP file properties`,-1)]]),_:1}),t[4]||=w(`.`,-1)]),t[12]||=b(`p`,null,`The properties should be specified exactly as they would appear in the RDP file. Specify one property at a time. The properties will be added to the RDP file as-is, so ensure they are valid RDP properties.`,-1),b(`p`,null,[t[7]||=w(`If a RemoteApp’s or desktop’s RDP file is already signed, RAWeb will refus to inject any additional properties that are in `,-1),E(n,{to:`/docs/policies/manage-rdp-signatures/#signed-properties`},{default:N(()=>[...t[5]||=[w(`the list of signable properties`,-1)]]),_:1}),t[8]||=w(` unless the `,-1),E(n,{to:`/docs/policies/manage-rdp-signatures/`},{default:N(()=>[...t[6]||=[b(`strong`,null,`Manage RDP signatures`,-1),w(` policy`,-1)]]),_:1}),t[9]||=w(` is set to `,-1),t[10]||=b(`strong`,null,`Sign unsigned and re-sign signed`,-1),t[11]||=w(`. Editing a signed RDP file to without re-signing it would invalidate the signature, and the Windows Remote Desktop client will reject the file with “This RDP File is corrupted”.`,-1)]),E(r,{translationKeyPrefix:`policies.RegistryApps.AdditionalProperties`}),t[13]||=b(`h2`,null,`Default values`,-1),t[14]||=b(`p`,null,`On new installations, RAWeb preconfigures this policy with the following properties by default:`,-1),t[15]||=b(`ul`,null,[b(`li`,null,[b(`code`,null,`drivestoredirect:s:*`),w(` (Redirects all local client drives to the session)`)]),b(`li`,null,[b(`code`,null,`redirectclipboard:i:1`),w(` (Enables clipboard redirection)`)])],-1),t[16]||=b(`p`,null,`If an administrator changes the policy to “not configured”, the preconfiguration is removed and RAWeb will no longer inject any additional properties.`,-1)])}}},Cr=e({default:()=>Or,nav_title:()=>Er,redirects:()=>Dr,title:()=>Tr}),wr={class:`markdown-body`},Tr=`$t{{ policies.LogFiles.DiscardAgeDays.title }}`,Er=`Log file retention`,Dr=[`policies/LogFiles.DiscardAgeDays`],Or={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.LogFiles.DiscardAgeDays.title }}`,nav_title:`Log file retention`,redirects:[`policies/LogFiles.DiscardAgeDays`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,wr,[t[0]||=b(`p`,null,[w(`RAWeb’s server will generate log files for select components to help with troubleshooting issues. They are generated and stored in the `),b(`code`,null,`App_Data\\logs`),w(` folder. (For a standard installation, the full path is `),b(`code`,null,`C:\\Program Files\\RAWeb\\Default Web Site\\RAWeb\\<version>\\App_Data\\logs`),w(`.)`)],-1),t[1]||=b(`p`,null,`The number of log files can grow over time, so it is recommended to configure a retention policy to automatically delete old log files. If you do not configure a retention policy, RAWeb will discard log files older than 3 days.`,-1),E(n,{translationKeyPrefix:`policies.LogFiles.DiscardAgeDays`}),t[2]||=b(`p`,null,[w(`To completely disable log file generation, set this policy to `),b(`strong`,null,`Disabled`),w(`.`)],-1),t[3]||=b(`p`,null,[w(`To retain log files for a specific number of days, set this policy to `),b(`strong`,null,`Enabled`),w(` and specify the desired number of days. For example, setting it to 7 days will retain log files for one week before they are automatically deleted. There is no limit on the number of days you may retain log files, but keep in mind that retaining log files for longer periods will consume more disk space.`)],-1)])}}},kr=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/logintc-auth-flow-Cl0DOHDi.webp`,Ar=e({default:()=>Fr,nav_title:()=>Nr,redirects:()=>Pr,title:()=>Mr}),jr={class:`markdown-body`},Mr=`$t{{ policies.App.Auth.MFA.LoginTC.title }}`,Nr=`LoginTC MFA`,Pr=[`policies/App.Auth.MFA.LoginTC`],Fr={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.Auth.MFA.LoginTC.title }}`,nav_title:`LoginTC MFA`,redirects:[`policies/App.Auth.MFA.LoginTC`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`),i=Q(`InfoBar`);return z(),v(`div`,jr,[t[6]||=b(`p`,null,`Enable this policy to require users to provide a second factor of authentication via LoginTC when signing in to RAWeb.`,-1),b(`p`,null,[t[1]||=w(`For alternative providers and MFA caveats, see `,-1),E(n,{to:`/docs/security/mfa`},{default:N(()=>[...t[0]||=[w(`Enable multi-factor authentication (MFA) for the web app`,-1)]]),_:1}),t[2]||=w(`.`,-1)]),E(r,{translationKeyPrefix:`policies.App.Auth.MFA.LoginTC`}),t[7]||=f(`<p>Jump to a section:</p><ul><li><a href="docs/policies/logintc-mfa/#auth-flow">Authentication flow</a></li><li><a href="docs/policies/logintc-mfa/#about-logintc">About LoginTC</a></li><li><a href="docs/policies/logintc-mfa/#create-logintc-app">Create RAWeb application in LoginTC</a></li><li><a href="docs/policies/logintc-mfa/#configure-integration">Configure RAWeb to use LoginTC</a></li><li><a href="docs/policies/logintc-mfa/#exclude-accounts">Exclude specific accounts from LoginTC MFA</a></li></ul><h2 id="auth-flow">Authentication flow</h2><p>When a user signs in to RAWeb with the LoginTC MFA policy enabled, the following flow occurs:</p><ol><li>The user enters their username and password in RAWeb’s sign-in form.</li><li>RAWeb verifies that the username and password are correct.</li><li>RAWeb updates its cache of the user’s details (if the user cache is enabled).</li><li>RAWeb checks if a LoginTC MFA policy is configured for the user’s domain. If no policy is found or the user’s account is excluded, the user is signed in without further prompts.</li><li>RAWeb instructs the web client to load the LoginTC authentication prompt.</li><li>The user completes the LoginTC authentication challenge.</li><li>LoginTC redirects to RAWeb.</li><li>If RAWeb receives a successful authentication response from LoginTC, the user is signed in to RAWeb. If the response indicates a failure or is missing, the sign-in attempt is rejected.</li></ol>`,5),E(i,null,{default:N(()=>[...t[3]||=[b(`p`,null,`The LoginTC integration requires that a user with the same username exists in both the RAWeb host machine and LoginTC. If the user does not exist in LoginTC, the LoginTC authentication will fail and the sign-in attempt will be rejected.`,-1)]]),_:1}),t[8]||=b(`img`,{width:`500`,src:kr,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`580`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[9]||=f(`<h2 id="about-logintc">About LoginTC</h2><p><a href="https://www.logintc.com/" target="_blank" rel="noopener noreferrer">LoginTC</a> provides multi-factor authentication for a variety of applications and services. RAWeb integrates with LoginTC to provide a second factor of authentication for users signing in to the web app.</p><h2 id="create-logintc-app">Create RAWeb application in LoginTC</h2><ol><li>Sign in to your LoginTC Admin Panel. <br> \xA0\xA0\xA0\xA0For LoginTC Cloud: <a href="https://cloud.logintc.com/" target="_blank" rel="noopener noreferrer">https://cloud.logintc.com</a></li><li>In the left navigation menu, click <strong>Applications</strong>.</li><li>At the top right of the Applications page, click <strong>Create Application</strong>.</li><li>Find <strong>RAWeb</strong> in the list of applications and click it to create a new application for RAWeb. You will be redirected to the new application’s page.</li><li>Note the <strong>Application ID</strong> and <strong>Application API Key</strong>. You will need these to configure RAWeb.</li></ol><h2 id="configure-integration">Configure RAWeb to use LoginTC</h2><ol><li>In RAWeb’s web interface, go to the <strong>Settings</strong> page and click the <strong>Policies</strong> tab.</li><li>Open the <strong>Configure LoginTC multi-factor authentication (MFA)</strong> policy dialog.</li><li>Set the policy state to <strong>Enabled</strong>.</li><li>In the <strong>Options » Applications</strong> section, click <strong>Add new</strong>.</li><li>Enter the following values: <ul><li><strong>Application ID</strong>: Enter the application ID obtained from LoginTC.</li><li><strong>API key</strong>: Enter the API key obtained from LoginTC.</li><li><strong>Host</strong>: Enter the hostname of your LoginTC instance. For LoginTC Cloud, use <code>cloud.logintc.com</code>.</li><li><strong>Domains</strong>: Enter a comma-separated list of domains (e.g., <code>INTERNAL,TESTBOX,example.org</code>) for which this LoginTC configuration should be used. Use <code>*</code> to apply the connection to all domains. The domains specified here should match the domain part of the username used to sign in (e.g., for the username <code>INTERNAL\\alice</code>, the domain is <code>INTERNAL</code>).</li></ul></li><li>Click OK to save the policy.</li><li>Sign out of RAWeb and sign back in to test the configuration. After entering your credentials, you should be prompted to complete the second factor authentication via LoginTC.</li></ol><p>If you need different LoginTC configurations for different domains, repeat steps 4-6 to add additional connections with the appropriate domains assigned to each application ID, API key, and hostname.</p>`,7),E(i,null,{default:N(()=>[...t[4]||=[b(`p`,null,[w(`Wildcard domains (`),b(`code`,null,`*`),w(`) will match any domain not explicitly listed in other connections.`)],-1)]]),_:1}),t[10]||=f(`<h2 id="exclude-accounts">Exclude specific accounts from LoginTC MFA</h2><p>To exclude specific user accounts from being prompted for LoginTC MFA, you can add their usernames to the <strong>Excluded account usernames</strong> field in the LoginTC MFA policy dialog. Usernames should be specified in the format <code>DOMAIN\\username</code> or <code>domain.tld\\username</code>. For local accounts, use <code>.\\username</code> or <code>MACHINE_NAME\\username</code>, where <code>MACHINE_NAME</code> is the name of the computer.</p>`,2),E(i,{severity:`caution`,title:`Caution`},{default:N(()=>[...t[5]||=[w(` The username is case-sensitive and must match exactly the username used during sign-in. The domain part is case-insensitive. `,-1),b(`div`,{style:{"margin-top":`4px`}},null,-1),w(` RAWeb will automatically translate the username to the correct case based on the user's actual account information when they sign in. However, when adding usernames to the exclusion list, ensure that the case matches exactly. `,-1)]]),_:1}),t[11]||=f(`<ol><li>In RAWeb’s web interface, go to the <strong>Settings</strong> page and click the <strong>Policies</strong> tab.</li><li>Open the <strong>Configure LoginTC multi-factor authentication (MFA)</strong> policy dialog.</li><li>In the <strong>Options » Excluded accounts</strong> section, click <strong>Add new</strong>.</li><li>Enter the username of an account to exclude in the format described above. To exclude multiple accounts, add each username as a separate entry.</li><li>Click OK to save the policy.</li><li>Sign out of RAWeb and sign back in with an excluded account to verify that the LoginTC MFA prompt is not shown.</li></ol>`,1)])}}},Ir=e({default:()=>Vr,nav_title:()=>zr,redirects:()=>Br,title:()=>Rr}),Lr={class:`markdown-body`},Rr=`$t{{ policies.RDP.ManageSignatures.title }}`,zr=`Manage RDP signatures`,Br=[`policies/RDP.StripSignatures`,`policies/RDP.ManageSignatures`,`policies/strip-rdp-signatures`],Vr={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.RDP.ManageSignatures.title }}`,nav_title:`Manage RDP signatures`,redirects:[`policies/RDP.StripSignatures`,`policies/RDP.ManageSignatures`,`policies/strip-rdp-signatures`]}}),(e,t)=>{let n=Q(`PolicyDetails`),r=Q(`RouterLink`);return z(),v(`div`,Lr,[t[5]||=f(`<p>This policy controls whether RAWeb strips or adds the <code>signature:s</code> and <code>signscope:s</code> RDP file properties before an <code>.rdp</code> file is served.</p><p>Four modes are available:</p><ul><li><strong>Do nothing</strong>: RDP files are served as-is.</li><li><strong>Strip all signatures</strong>: the <code>signature:s</code> and <code>signscope:s</code> properties are removed from every RDP file. This is useful when a signed <code>.rdp</code> file was provided to RAWeb but an administrator needs to edit a property covered by <code>signscope:s</code> (which would otherwise cause a security warning when connecting). Stripping signatures also allows signed RDP files to be launched via <code>rdp://</code> URLs and lets users freely configure options such as Clipboard, Printers, and Local Drives in mstsc.exe before connecting.</li><li><strong>Sign unsigned</strong>: RDP files that do not already have a signature are signed with the configured certificate. Files that already carry a signature are left untouched.</li><li><strong>Sign unsigned and re-sign signed</strong>: RDP files are always (re-)signed with the configured certificate, replacing any existing signature.</li></ul><p>Signing lets Remote Desktop clients detect tampering with security-relevant RDP file properties between RAWeb and the client. As of April 2026, Windows Remote Desktop clients also show a warning when attempting to use an unsigned and untrusted RDP file.</p>`,4),E(n,{translationKeyPrefix:`policies.RDP.ManageSignatures`}),t[6]||=b(`h2`,null,`Certificate`,-1),t[7]||=b(`p`,null,[w(`Signing requires a certificate in the `),b(`strong`,null,`LocalMachine\\My`),w(` certificate store on the RAWeb server. The installer will configure RAWeb to use the certificate bound to the web site’s HTTPS binding. The certificate must be trusted by the client machine for signing to be effective.`)],-1),t[8]||=b(`p`,null,`If the configured certificate cannot be found or used (it expired or was removed), RDP files are served unsigned.`,-1),t[9]||=b(`p`,null,`If you change the web site’s HTTPS binding to use a different certificate, you must edit the policy to have the correct certificate thumbprint. Additionally, you must make sure that the new certificate can be read by the application pool identity of the RAWeb installation. The easiest way to do this is to re-run the RAWeb installer and enable the option to sign RDP files.`,-1),t[10]||=b(`h2`,{id:`signed-properties`},`Signed properties`,-1),t[11]||=b(`p`,null,`When signing is enabled, every signable RDP property is included in the signature if it is present in the file. There is no way to sign a file while excluding an individual property; the RDP signing format has no way to leave a recognized signable property present in the file but outside the signature, and the Windows Remote Desktop client rejects such a file with the message, “This RDP File is corrupted”.`,-1),b(`p`,null,[t[1]||=w(`For the same reason, if an RDP file that was provided to RAWeb was already signed, RAWeb will not add or change a signable property on that file unless the policy is set to `,-1),t[2]||=b(`strong`,null,`Sign unsigned and re-sign signed`,-1),t[3]||=w(`. This applies both to the values RAWeb itself would normally set for a resource (such as its address or RemoteApp command line) and to properties added via the `,-1),E(r,{to:`/docs/policies/inject-rdp-properties/`},{default:N(()=>[...t[0]||=[w(`Additional RemoteApp properties`,-1)]]),_:1}),t[4]||=w(` policy. In the RDP file properties editor, a signable property on an already-signed file is disabled and is indicated by a lock icon.`,-1)]),t[12]||=f(`<p>The following properties are signable and will be included in the signature if present:</p><ul><li>full address:s:</li><li>alternate full address:s:</li><li>pcb:s</li><li>use redirection server name:i:</li><li>server port:i:</li><li>negotiate security layer:i:</li><li>enablecredsspsupport:i</li><li>disableconnectionsharing:i</li><li>autoreconnection enabled:i</li><li>gatewayhostname:s</li><li>gatewayusagemethod:i</li><li>gatewayprofileusagemethod:i</li><li>gatewaycredentialssource:i</li><li>support url:s:</li><li>promptcredentialonce:i</li><li>require pre-authentication:i:</li><li>pre-authentication server address:s:</li><li>alternate shell:s:</li><li>shell working directory:s:</li><li>remoteapplicationprogram:s</li><li>remoteapplicationexpandworkingdir:s</li><li>remoteapplicationmode:i</li><li>remoteapplicationguid:s</li><li>remoteapplicationname:s</li><li>remoteapplicationicon:s</li><li>remoteapplicationfile:s</li><li>remoteapplicationfileextensions:s</li><li>remoteapplicationcmdline:s</li><li>remoteapplicationexpandcmdline:s</li><li>prompt for credentials:i:</li><li>authentication level:i:</li><li>audiomode:i</li><li>redirectdrives:i</li><li>redirectprinters:i</li><li>redirectcomports:i</li><li>redirectsmartcards:i</li><li>redirectposdevices:i</li><li>redirectclipboard:i</li><li>devicestoredirect:s</li><li>drivestoredirect:s</li><li>loadbalanceinfo:s</li><li>redirectdirectx:i</li><li>rdgiskdcproxy:i</li><li>kdcproxyname:s</li><li>eventloguploadaddress:s</li><li>enablerdsaadauth:i</li><li>redirectwebauthn:i</li></ul>`,2)])}}},Hr=e({default:()=>qr,nav_title:()=>Gr,redirects:()=>Kr,title:()=>Wr}),Ur={class:`markdown-body`},Wr=`$t{{ policies.App.Icon.title }}`,Gr=`Override app icons`,Kr=[`policies/App.Icon`],qr={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.Icon.title }}`,nav_title:`Override app icons`,redirects:[`policies/App.Icon`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Ur,[t[0]||=b(`p`,null,`By default, RAWeb uses its own built-in icons for the web app. Icons include the titlebar icon, the splash screen icon, the default resource icon, the default desktop wallpapers, and the PWA icons that are used by browsers and operating systems when the web app is installed on a device.`,-1),t[1]||=b(`p`,null,`This policy lets you replace the icons with custom images. You can override any combination of the available icon slots; slots that are not overridden continue to use the built-in icons.`,-1),E(n,{translationKeyPrefix:`policies.App.Icon`}),t[2]||=b(`p`,null,`To change the titlebar icon, override the 72x72 icon.`,-1),t[3]||=b(`p`,null,`To change the splash screen icon, override the 192x192 icon.`,-1),t[4]||=b(`h2`,null,`Supported icon formats`,-1),t[5]||=b(`p`,null,`Any image format that browsers can render is accepted (PNG, JPEG, WebP, SVG, ICO). The uploaded image will be resized to fit the target dimensions using contain scaling, centered on a transparent background, and re-encoded as PNG.`,-1)])}}},Jr=e({default:()=>$r,nav_title:()=>Zr,redirects:()=>Qr,title:()=>Xr}),Yr={class:`markdown-body`},Xr=`$t{{ policies.Workspace.ShowMultiuserResourcesUserAndGroupNames.title }}`,Zr=`User and group folders`,Qr=[`policies/Workspace.ShowMultiuserResourcesUserAndGroupNames`],$r={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.Workspace.ShowMultiuserResourcesUserAndGroupNames.title }}`,nav_title:`User and group folders`,redirects:[`policies/Workspace.ShowMultiuserResourcesUserAndGroupNames`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Yr,[E(n,{translationKeyPrefix:`policies.Workspace.ShowMultiuserResourcesUserAndGroupNames`,open:``})])}}},ei=e({default:()=>ai,nav_title:()=>ri,redirects:()=>ii,title:()=>ni}),ti={class:`markdown-body`},ni=`$t{{ policies.App.SimpleModeEnabled.title }}`,ri=`Simple mode`,ii=[`policies/App.SimpleModeEnabled`],ai={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.SimpleModeEnabled.title }}`,nav_title:`Simple mode`,redirects:[`policies/App.SimpleModeEnabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,ti,[E(n,{translationKeyPrefix:`policies.App.SimpleModeEnabled`,open:``})])}}},oi=e({default:()=>di,nav_title:()=>li,redirects:()=>ui,title:()=>ci}),si={class:`markdown-body`},ci=`$t{{ policies.App.StatusBarVisibility.title }}`,li=`Status bar`,ui=[`policies/App.StatusBarVisibility`],di={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.StatusBarVisibility.title }}`,nav_title:`Status bar`,redirects:[`policies/App.StatusBarVisibility`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,si,[t[0]||=f(`<p>The status bar appears at the bottom of pages that list resources. It shows the number of items and has buttons for switching between views. By default, it only appears in the details view. Each user can change this in their settings. This policy sets it for all users.</p><p>The policy accepts these values:</p><table><thead><tr><th>Value</th><th>Behavior</th></tr></thead><tbody><tr><td><code>never</code></td><td>The status bar never appears.</td></tr><tr><td><code>always</code></td><td>The status bar appears in every view.</td></tr><tr><td><code>details-only</code></td><td>The status bar only appears in the details view.</td></tr></tbody></table>`,3),E(n,{translationKeyPrefix:`policies.App.StatusBarVisibility`,open:``})])}}},fi=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/confirm-password-dialog-5S0ZEw4l.webp`,pi=e({default:()=>vi,nav_title:()=>gi,redirects:()=>_i,title:()=>hi}),mi={class:`markdown-body`},hi=`$t{{ policies.App.Auth.Sudo.Enabled.title }}`,gi=`Tiered token privileges`,_i=[`policies/App.Auth.Sudo.Enabled`],vi={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.App.Auth.Sudo.Enabled.title }}`,nav_title:`Tiered token privileges`,redirects:[`policies/App.Auth.Sudo.Enabled`]}}),(e,t)=>{let n=Q(`PolicyDetails`),r=Q(`InfoBar`);return z(),v(`div`,mi,[t[1]||=b(`p`,null,`Administrators normally sign in to RAWeb with read-only administrative access. To perform a privileged action, such as adding a RemoteApp or changing a policy, they must confirm their password again to obtain a short-lived, elevated authorization token. In general, any action that results in changes to data controlled by RAWeb requires elevated permissions.`,-1),t[2]||=b(`p`,null,`When an administrator attempts a privileged action without an elevated authorization token, the request is rejected and a dialog appears with a prompt to confirm the administrator’s password. Once confirmed, RAWeb issues a separate, short-lived auth ticket (valid for one hour) with read and write administrative access, and the original request is retried automatically.`,-1),t[3]||=b(`img`,{src:fi,width:`400`,alt:`A dialog with a prompt to re-enter an account password`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`348`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(n,{translationKeyPrefix:`policies.App.Auth.Sudo.Enabled`}),t[4]||=b(`h2`,null,`Behavior when the policy is disabled`,-1),E(r,{title:`Important security warning`,severity:`caution`},{default:N(()=>[...t[0]||=[w(` Disabling this policy is not recommended. RAWeb's tokens are long-lived, and allowing administrators to receive write access in their main login token increases the risk of damages if an administrator's token is compromised. `,-1)]]),_:1}),t[5]||=b(`p`,null,`When this policy is disabled, administrators are granted read-and-write administrative access immediately upon signing in, and are not prompted to elevate via sudo when performing a privileged action. This is less secure, as it allows an attacker who compromises an administrator’s account to make changes without needing to know the administrator’s password.`,-1),t[6]||=b(`h2`,null,`Existing sessions are not affected`,-1),t[7]||=b(`p`,null,`This policy only affects new logins; it does not change the privilege level of auth cookies that have already been issued. Administrators who are already signed in keep their current access level until they sign in again.`,-1),t[8]||=b(`h2`,null,`Workspace authentication`,-1),t[9]||=b(`p`,null,[w(`All workspace authentication via the `),b(`code`,null,`/api/auth/workspace`),w(` endpoint is performed at the lowest privilege level (ReadOnlyUser). This means that workspace clients cannot view or modify any administrative data. This behavior cannot be controlled via policy.`)],-1),t[10]||=b(`h1`,null,`Older versions of RAWeb`,-1),t[11]||=b(`p`,null,`RAWeb versions from before August 2026 did not have the tiered token privileges feature, and administrators always signed in with read-and-write administrative access. We recommend upgrading to a newer version of RAWeb and enabling this policy to improve security.`,-1)])}}},yi=e({default:()=>wi,nav_title:()=>Si,redirects:()=>Ci,title:()=>xi}),bi={class:`markdown-body`},xi=`Enable the test sign-in form`,Si=`Test sign-in form`,Ci=[`policies/App.Auth.TestLoginForm.Enabled`],wi={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Enable the test sign-in form`,nav_title:`Test sign-in form`,redirects:[`policies/App.Auth.TestLoginForm.Enabled`]}}),(e,t)=>{let n=Q(`InfoBar`);return z(),v(`div`,bi,[t[1]||=b(`p`,null,`RAWeb includes a simple sign-in form for troubleshooting. It sends a username and password directly to RAWeb’s sign-in endpoint and shows the response without the rest of the web app. This can help you find out whether a sign-in problem comes from the server or from the web app.`,-1),t[2]||=b(`p`,null,[w(`The form is disabled by default. When it is disabled, its address responds with `),b(`code`,null,`404 Not Found`),w(`.`)],-1),E(n,{severity:`caution`,title:`Disable the form when you finish troubleshooting`},{default:N(()=>[...t[0]||=[b(`p`,null,`The test sign-in form is not intended for everyday use. Enable it only while you troubleshoot, and disable it again afterward.`,-1)]]),_:1}),t[3]||=b(`p`,null,[w(`This policy cannot be changed from the `),b(`strong`,null,`Policies`),w(` tab in the web app. You must change it with IIS Manager on the server. This prevents someone who signs in to the web app as an administrator from enabling the form.`)],-1),t[4]||=b(`h2`,null,`Enable the form`,-1),t[5]||=b(`ol`,null,[b(`li`,null,[w(`Open `),b(`strong`,null,`IIS Manager`),w(` and expand the tree in the `),b(`strong`,null,`Connections pane`),w(` on the left side until you can see the `),b(`strong`,null,`RAWeb`),w(` application. The default name is `),b(`strong`,null,`RAWeb`),w(`, but it may have a different name if you performed a manual installation to a different folder. Click on the `),b(`strong`,null,`RAWeb`),w(` application.`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Features View`),w(`, double click `),b(`strong`,null,`Application Settings`),w(),b(`br`),b(`img`,{width:`860`,src:Ut,height:`471`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Actions pane`),w(`, click `),b(`strong`,null,`Add`),w(` to open the `),b(`strong`,null,`Add Application Setting`),w(` dialog. `),b(`br`),b(`img`,{width:`860`,src:Wt,height:`471`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Specify the properties. For `),b(`strong`,null,`Name`),w(`, use `),b(`code`,null,`App.Auth.TestLoginForm.Enabled`),w(`. For `),b(`strong`,null,`Value`),w(`, use `),b(`code`,null,`true`),w(`.`)]),b(`li`,null,[w(`When you are finished, click `),b(`strong`,null,`OK`),w(`.`)])],-1),t[6]||=f(`<p>The form is now available at <code>/api/auth/login</code>. If RAWeb is installed in a folder of the web site, add that folder to the start of the path (for example, <code>https://example.raweb.app/RAWeb/api/auth/login</code>).</p><h2>Disable the form</h2><ol><li>Open <strong>IIS Manager</strong> and expand the tree in the <strong>Connections pane</strong> on the left side until you can see the <strong>RAWeb</strong> application. The default name is <strong>RAWeb</strong>, but it may have a different name if you performed a manual installation to a different folder. Click on the <strong>RAWeb</strong> application.</li><li>In the <strong>Features View</strong>, double click <strong>Application Settings</strong>.</li><li>Click <code>App.Auth.TestLoginForm.Enabled</code> in the list.</li><li>In the <strong>Actions pane</strong>, click <strong>Remove</strong>. When IIS Manager asks you to confirm, click <strong>Yes</strong>.</li></ol>`,3)])}}},Ti=e({default:()=>Ai,nav_title:()=>Oi,redirects:()=>ki,title:()=>Di}),Ei={class:`markdown-body`},Di=`Configure the user cache`,Oi=`User cache`,ki=[`policies/UserCache.Enabled`,`policies/UserCache.StaleWhileRevalidate`],Ai={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Configure the user cache`,nav_title:`User cache`,redirects:[`policies/UserCache.Enabled`,`policies/UserCache.StaleWhileRevalidate`]}}),(e,t)=>{let n=Q(`PolicyDetails`);return z(),v(`div`,Ei,[t[0]||=b(`h2`,null,`Enable the user cache`,-1),t[1]||=b(`p`,null,`The user cache stores details about a user every time they sign in, and RAWeb will fall back to the details in the user cache if the domain controller cannot be reached. If RAWeb is unable to load group memberships from the domain, the group membership cached in the user cache is used instead.`,-1),t[2]||=b(`p`,null,[w(`For domain-joined Windows machines, when the user cache is enabled and the domain controller cannot be accessed, the authentication mechanism will populate RAWeb’s user cache with the `),b(`a`,{href:`https://learn.microsoft.com/en-us/troubleshoot/windows-server/user-profiles-and-logon/cached-domain-logon-information`,target:`_blank`,rel:`noopener noreferrer`},`cached domain logon information`),w(` stored by Windows, if available. By default, Windows caches the credentials of the last 10 users who have logged on to the machine.`)],-1),t[3]||=b(`p`,null,`RAWeb’s mechanism for verifying user and group information may be unable to access user information if the machine with RAWeb is in a domain environment with one-way trust relationships. In such environments, if the domain controller for the user’s domain cannot be reached, RAWeb will only be able to populate the user cache upon initial logon.`,-1),t[4]||=b(`p`,null,[w(`When the `),b(`code`,null,`UserCache.Enabled`),w(` appSetting (policy) is enabled, a SQLite database is created in the App_Data folder that contains username, full name, domain, user sid, and group names and sids.`)],-1),E(n,{translationKeyPrefix:`policies.UserCache.Enabled`}),t[5]||=b(`h2`,null,`Leverage the user cache for faster load times`,-1),t[6]||=b(`p`,null,`The user cache also improves the time it takes for RAWeb to load user details. When the user cache is enabled, RAWeb will use the cached user details while it revalidates the details in the background. This can significantly improve performance in environments with a large number of groups or slow domain controllers.`,-1),t[7]||=b(`p`,null,[w(`By default, RAWeb will use the cached user details for up to 1 minute before requiring revalidation. This duration can be adjusted using the `),b(`code`,null,`UserCache.StaleWhileRevalidate`),w(` policy. `),b(`br`),w(` If RAWeb is unable to revalidate the user details (for example, if the domain controller is unreachable), it will continue to use the cached details until revalidation is successful.`)],-1),E(n,{translationKeyPrefix:`policies.UserCache.StaleWhileRevalidate`})])}}},ji=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/webGuacd-method-6fmSkezV.webp`,Mi=e({default:()=>Li,nav_title:()=>Fi,redirects:()=>Ii,title:()=>Pi}),Ni={class:`markdown-body`},Pi=`$t{{ policies.GuacdWebClient.Address.title }}`,Fi=`Web client connection method`,Ii=[`policies/GuacdWebClient.Address`],Li={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`$t{{ policies.GuacdWebClient.Address.title }}`,nav_title:`Web client connection method`,redirects:[`policies/GuacdWebClient.Address`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`PolicyDetails`);return z(),v(`div`,Ni,[t[3]||=b(`p`,null,`The web client allows users to access their desktops and applications through a web browser. This policy controls whether RAWeb will use a Guacamole daemon (guacd) as a remote desktop proxy to provide web client access.`,-1),t[4]||=b(`img`,{width:`400`,src:ji,height:`210`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[5]||=b(`p`,null,`When enabled and properly configured, users will see a “Connect in browser” button in the connection dialog, allowing them to use the remote desktop connection proxy.`,-1),t[6]||=b(`p`,null,`When disabled, the “Connect in browser” option will not be shown, preventing users from accessing the web client.`,-1),t[7]||=b(`p`,null,`If no other connection methods are enabled, users will be unable to connect to resources via the web app. Instead, they will see this following dialog:`,-1),t[8]||=b(`img`,{width:`400`,src:Qt,height:`185`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[9]||=b(`h2`,null,`Prerequisites`,-1),t[10]||=b(`p`,null,[w(`The web client requires the RAWeb server to have access to a `),b(`a`,{href:`https://guacamole.apache.org/`,target:`_blank`,rel:`noopener noreferrer`},`Guacamole`),w(` daemon (`),b(`a`,{href:`https://hub.docker.com/r/guacamole/guacd/`,target:`_blank`,rel:`noopener noreferrer`},`guacd`),w(`). There are two options for providing guacd to RAWeb:`)],-1),b(`ul`,null,[b(`li`,null,[E(n,{to:`/docs/web-client/prerequisites#opt1`},{default:N(()=>[...t[0]||=[w(`Option 1. Allow RAWeb to start its own guacd instance`,-1)]]),_:1}),t[1]||=w(` (recommended for most environments)`,-1)]),b(`li`,null,[E(n,{to:`/docs/web-client/prerequisites#opt2`},{default:N(()=>[...t[2]||=[w(`Option 2. Provide an address to an existing guacd server`,-1)]]),_:1})])]),t[11]||=b(`h2`,null,`Configuration`,-1),E(r,{translationKeyPrefix:`policies.GuacdWebClient.Address`,open:``})])}}},Ri=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/drag-CQzdixLH.webp`,zi=e({default:()=>Ui,nav_title:()=>Hi,title:()=>Vi}),Bi={class:`markdown-body`},Vi=`Exporting and importing managed resources`,Hi=`Export and import resources`,Ui={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Exporting and importing managed resources`,nav_title:`Export and import resources`}}),(e,t)=>(z(),v(`div`,Bi,[...t[0]||=[f(`<h2>Export</h2><p>RAWeb allows you to export all managed resources (uploaded RDP files, manually created RemoteApps and desktops, and registry-based resources) individually or as a bundle.</p><h3>Export a single managed resource</h3><ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Right click on the resource you want to export and choose <strong>Export as resource file</strong>.</li><li>Your browser will download a <code>.tsresource</code> file. This file is a special zip archive that contains an RDP file, a metadata file, and associated icons or wallpaper for the resource.</li></ol><h3>Export all managed resources</h3><ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the <strong>More actions</strong> button. Chose <strong>Export resources archive</strong>.</li><li>Once the archive is ready, your browser will download a <code>.tsresourcebundle</code> file. This file is a zip archive that contains <code>.tsresource</code> files for each resource.</li></ol><h2>Import</h2><p>RAWeb also allows you to import any <code>.rdp</code> file or previously exported <code>.resource</code>, <code>.tsresource</code>, or <code>.tsresourcebundle</code> file.</p><h3>Import by dragging and dropping one or more files</h3>`,9),b(`ol`,null,[b(`li`,null,[w(`Drag and drop one or more `),b(`code`,null,`.rdp`),w(`, `),b(`code`,null,`.resource`),w(`, `),b(`code`,null,`.tsresource`),w(`, or `),b(`code`,null,`.tsresourcebundle`),w(` files onto the RAWeb web interface.`)]),b(`li`,null,[w(`RAWeb will show an `),b(`strong`,null,`Import resources`),w(` dialog. For each resource, review the details and make any necessary changes. To skip a resource, choose `),b(`strong`,null,`Skip`),w(`. To accept a resource, choose `),b(`strong`,null,`OK`),w(`. To cancel importing any remaining resources, choose `),b(`strong`,null,`Cancel`),w(`. `),b(`br`),b(`img`,{width:`663`,style:{height:`400 !important`,border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`497`,src:Ri,xmlns:`http://www.w3.org/1999/xhtml`})])],-1),f(`<h3>Import from the more actions menu</h3><ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the <strong>More actions</strong> button. Chose <strong>Add resources from files</strong></li><li>Select one or more <code>.rdp</code>, <code>.resource</code>, <code>.tsresource</code>, or <code>.tsresourcebundle</code> files from your computer. Click <strong>Open</strong>.</li><li>RAWeb will show an <strong>Import resources</strong> dialog. For each resource, review the details and make any necessary changes. To skip a resource, choose <strong>Skip</strong>. To accept a resource, choose <strong>OK</strong>. To cancel importing any remaining resources, choose <strong>Cancel</strong>.</li></ol>`,2)]]))}},Wi=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/file-type-associations-button-CwZZsihZ.webp`,Gi=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/file-type-associations-dialog-CyUUQq9d.webp`,Ki=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/add-file-types-to-rdp-files-Cb1-AYUE.png`,qi=e({default:()=>Zi,nav_title:()=>Xi,title:()=>Yi}),Ji={class:`markdown-body`},Yi=`File type associations for RAWeb webfeed clients`,Xi=`File type associations`,Zi={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`File type associations for RAWeb webfeed clients`,nav_title:`File type associations`}}),(e,t)=>{let n=Q(`CodeBlock`);return z(),v(`div`,Ji,[t[4]||=f(`<p>RAWeb can associate file types on clients to RemoteApps. For example, you can configure RAWeb to open a Microsoft Word RemoteApp when the client opens a <code>.docx</code> file.</p><h2>Requirements</h2><p>The following requirements must be met for file type associations to work:</p><ul><li>The client must be connected to RAWeb’s webfeed.</li><li>The client webfeed URL must be configured via Group Policy (or Local Policy).</li><li>RDP files need to have file types listed within.</li><li>Each RemoteApp must be configured to allow command line parameters. This is true for all RemoteApps created via RAWeb.</li></ul><p>File type associations <strong>will not work</strong> if you configure the webfeed URL via the RemoteApp and Desktop Connections control panel. You <strong>must</strong> configure it via policy. If you cannot configure the policy, you may be able to use <a href="https://www.cyberdrain.com/adding-remote-app-file-associations-via-powershell/" target="_blank" rel="noopener noreferrer">Kelbin Tegelaar’s workaround</a>.</p><h2 id="managed-resource-file-type-associations">Add file type associations to managed resources</h2>`,6),t[5]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Click the RemoteApp for which you want to configure file type associations.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Advanced`),w(` group, click the `),b(`strong`,null,`Configure file type associations`),w(` button.`),b(`br`),b(`img`,{width:`500`,alt:``,src:Wi,height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`You will see a dialog where you can add, remove, and edit file type associations.`),b(`br`),w(` Additionally, for RemoteApps that belong to the terminal server that hosts RAWeb, you can select specific icons for each file type association. `),b(`br`),w(` Click `),b(`strong`,null,`Add association`),w(` to add a new file type association. All file type associations must start with a dot and must not include an asterisk.`),b(`br`),b(`img`,{width:`430`,alt:``,src:Gi,height:`558`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to confirm the specified file type associations.`)]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp details.`)])],-1),t[6]||=b(`h2`,null,`Manually add file type associations to RDP files`,-1),b(`ol`,null,[t[2]||=b(`li`,null,[b(`p`,null,`Open the RDP file in a text editor.`)],-1),b(`li`,null,[t[0]||=b(`p`,null,`Add a new line:`,-1),E(n,{code:`remoteapplicationfileextensions:s:[file extensions separated by commas]
`}),t[1]||=b(`p`,null,[b(`img`,{src:Ki,alt:``})],-1)])]),t[7]||=f(`<h3>Add icons for each file type</h3><p>To add icons for file type associations, specify an <code>.ico</code> or <code>.png</code> file with the same name as the <code>.rdp</code> file followed by a dot (.) and then the file extension.</p><p>For example, to set an icon for all <code>.docx</code> files which will open via <code>Word.rdp</code>, you would need an icon file named: <code>Word.docx.ico</code>.</p>`,3),E(g($),null,{default:N(()=>[...t[3]||=[w(` RAWeb will not include an icon in the workspace/webfeed unless the width and height are the same. `,-1)]]),_:1})])}}},Qi=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/apps%20manager-cVcnK7r2.webp`,$i=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/add%20new%20file%20resource-atqrccf4.webp`,ea=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/file-managed-resource--select-wallpaper-button-DRyTLr_K.webp`,ta=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/file-managed-resource--wallpaper-preview-ULrP1o2-.webp`,na=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/rdp-file-properties-editor-Cq2h0VZS.webp`,ra=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/delete-remoteapp-danger-CW9LqPoo.webp`,ia=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/app%20discovery-DhYlZYS7.webp`,aa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/add%20new%20remoteapp-DiRTv0vz.webp`,oa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/select-icon-button-DghRuThZ.webp`,sa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/select-icon-dialog-u2YybjXh.webp`,ca=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/97a0db8c-768d-4f8c-89c6-5f597d1276ea-CXPnJxW0.png`,la=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/89e0db48-c585-4b08-8cd1-ab18fe0343f1-1Ao7T4vJ.png`,ua=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/apps-manager--system-desktop-focus-DlJz6BMe.webp`,da=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/system-desktop-properties-ChdQ-7tt.webp`,fa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/rdp-file-properties-editor--system-desktop-C5zrQqK0.webp`,pa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/28276875-8592-48f5-8db6-975d23136cff-i0taoQcn.png`,ma=e({default:()=>va,nav_title:()=>_a,title:()=>ga}),ha={class:`markdown-body`},ga=`Publishing RemoteApps and Desktops`,_a=`Publish RemoteApps and Desktops`,va={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Publishing RemoteApps and Desktops`,nav_title:`Publish RemoteApps and Desktops`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`RouterLink`),i=Q(`CodeBlock`);return z(),v(`div`,ha,[t[111]||=f(`<p>By default, RAWeb will install to <strong>C:\\Program Files\\RAWeb</strong>. Parts of this guide assume that RAWeb is installed to the default location.</p><p>RAWeb can publish RDP files from any device. RAWeb can also publish RemoteApps specified in the registry.</p><p>Jump to a section:</p><ul><li><a href="docs/publish-resources/#managed-file-resources">Managed/uploaded RDP files</a></li><li><a href="docs/publish-resources/#managed-registry-resources">Registry RemoteApps and desktop</a></li><li><a href="docs/publish-resources/#remoteapp-tool">Registry RemoteApps via RemoteApp Tool (deprecated)</a></li><li><a href="docs/publish-resources/#host-system-desktop">Host system desktop</a></li><li><a href="docs/publish-resources/#standard-rdp-files">Standard RDP files</a></li></ul><h2 id="managed-file-resources">Managed/uploaded RDP files (managed file resources)</h2><p>RAWeb can publish any uploaded RDP file. The RDP file can point to any terminal server. These RemoteApps and desktops are called managed file resources and are stored in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\managed_resources</code>.</p><p>All uploaded RDP files must contain at least the <code>full address:s:</code> property.</p><p>An RDP file will be treated as a RemoteApp if it contains the <code>remoteapplicationmode:i:1</code> property. Otherwise, it will be treated as a desktop. RemoteApps must at least contain the <code>remoteapplicationprogram:s:</code> property.</p>`,8),E(n,{severity:`attention`,title:`Secure context required`},{default:N(()=>[...t[0]||=[w(` The resources manager requires a secure context (HTTPS). Make sure you access RAWeb's web interface via HTTPS in order to upload, edit, or delete managed file resources. `,-1),b(`br`,null,null,-1),b(`br`,null,null,-1),w(` If you cannot access RAWeb via HTTPS, you may access RAWeb from `,-1),b(`code`,null,`localhost`,-1),w(` (http://localhost/RAWeb) via any browser based on Chromium or Firefox on the host server – they treat localhost as a secure context. `,-1)]]),_:1}),t[112]||=b(`p`,null,`To upload an RDP file, sign in to RAWeb’s web interface with an administrator account and follow these steps:`,-1),t[113]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab. `),b(`br`),w(` You will see a list of resources currently managed by RAWeb. In addition to uploaded RDP files, this interface shows resources specified in the registry of the RAWeb host server. Uploaded managed file resources are denoted by a superscript lowercase greek letter `),b(`em`,null,`phi`),w(` (φ). `),b(`br`),b(`img`,{width:`700`,alt:``,src:Qi,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`544`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click the dropdown arrow next to the `),b(`strong`,null,`Add new RemoteApp`),w(` button at the top left of the page. Select `),b(`strong`,null,`Add from file`),w(` to open the file upload dialog.`)]),b(`li`,null,[w(`Select an RDP file from your computer. The RDP file must contain at least the following properties: `),b(`ul`,null,[b(`li`,null,[b(`code`,null,`full address:s:`)])])]),b(`li`,null,[w(`Once RAWeb finishes processing the selected RDP file, you will see an `),b(`strong`,null,`Add new RemoteApp`),w(` or `),b(`strong`,null,`Add new Desktop`),w(` dialog that is populated with details from the RDP file.`),b(`br`),b(`img`,{width:`500`,alt:``,src:$i,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Configure the properties as desired. Make sure that `),b(`strong`,null,`Show in web interface and workspace feeds`),w(` is set to `),b(`strong`,null,`Yes`),w(`. Click `),b(`strong`,null,`OK`),w(` to finish adding the resource.`)])],-1),t[114]||=b(`h3`,null,`Change a RemoteApp’s icon`,-1),t[115]||=b(`p`,null,`To change the icon for a managed file RemoteApp, you can upload any icon file that is supported by your browser. It will convert the icon to PNG format and store it in RAWeb’s managed resources folder. You will see a preview of the uploaded icon in the RemoteApp properties dialog before saving the changes.`,-1),t[116]||=b(`p`,null,`Light mode and dark mode icons can be specified separately. If only a light mode icon is specified, RAWeb will also use it for dark mode. Most workspace clients only support light mode icons.`,-1),E(n,{severity:`attention`,title:`Icon requirements`},{default:N(()=>[...t[1]||=[w(` RemoteApp icons must have the same width and height. RAWeb may choose to ignore icons that do not meet this requirement. `,-1)]]),_:1}),t[117]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Click the RemoteApp for which you want to change the icon.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Icon`),w(` group, click the `),b(`strong`,null,`Select icon`),w(` button for either light mode or dark mode. The browser will show a prompt to upload an icon.`),b(`br`),b(`img`,{width:`500`,alt:``,src:`data:image/webp;base64,UklGRtQLAABXRUJQVlA4WAoAAAAIAAAAKQMAFgEAVlA4INYKAABQbACdASoqAxcBPzGYxVgnJSsmIhLIkWYmCelu4XVHKion/OH9r7ev9L4g16HkbHHyxHMLguyC1UFZU7H/qeTQeomkjHiNJGPEaSMeI0kY8RpIx4jSRjxGkjHiNJGPEaSMeI0kY8RpIx4jSRjxGkizYkPWDCsToo6atNesjVIGkLm+8jgtupJDjnUNTvqg4RdSSHHOoanfVBwi6kg2vURppRlJ1BAfbW3PAaHC1jHiNJGPEaSMeI0kY8RpIx4jij4UH/lYES1jHiNJGPEaSMeI0kY8RpIzTfmRtvlN14fUrYTCWFFDC+VOMXIARHulvU1J0UDKFinaryt2YSCVF83U6CxdtwCLN4fpQxa4o/mu6KY4533x5boaSMeI0kY8RpMLfI6WgDZjfrsQAHtBq62aUIFBkjIYPWrG28PdF9gqJ2iq+rW21xWBS3Zn2SKnfBP4L51OCLl3JhPw52/lAuP9K3x5boaSMeI0mFvkc+WEI/pC2dJWvq5Z5xpNaF7dOg+CW8vu7tDAr+FnZb2k3luhpIx4jSRjxGkkN8ezEMShHumHMKtd7YWBG7DsYrcc+A9/Rkve2NAv84PNW9rGhpIx4jSRjxGkjHiNJIb49lYPNSKIhf3O+RLVVxei11AeGqLSIRRPR6qffXP704NrEFbU4/0rfHluhpIx4jSRjxM2CL0aey/e5BYb20c11fc5bpPBr68QxhdDGveewRLWMeI0kY8RpIzTfmRbak3FnwpGaPMedrvhSAYORMlVpFVbgkOGb2ZffmqB6zDmGuHovmOjNyQdjHiNJGPEaSMeI0mFvkcomVVLQ/OwqLauMIAM20N0sBRYBI3qcZuekHYwhcloBQeRaVoLg/CADltpjoVDtjMLbLp47fk9J+NqNz1qe7gr4fk0FxFWNhYZku+jz5miRqZvIiKoHU1UonlChRNJGPEaSMeI0kZpvzIdylcskQe5BYb20PVI9MyilWb/SQ86gl+5nqEsgkXLXZAlFb48t0NJGPEaSMeJmwRkwzygxx87+C4/0rfHluhpIx4jSRjxM2B9QNNMUuUGWz8Zwi6kkOOdQ1O+qDhF1JIcc6hqd9S65WrIN8gPZJDj1OUDKF8O1O+qDhF1JIcc6hqd9UHCLqQSFE0lZYmkjHiNJGPEaSMeI0kY8RpIx4jLAAD+/s8AAAAABkski/xi1LQO8ssAKwDBIXY5Z/30tuOH0LFBLHrWPvJ5D188RxKWeVvY9t8W1lHcjuoReMiDftyP0FHHvLfEmxlTvSws6xIdVGL8HlN46nINf2poMerpICkB30K9OLn3HOkfoc1eT/mAiRqsBzAdv5nGaGUSfyWzcp1UnwAGQsspuUEWR9fUVyq0JFWHgWQhZhyruNEGungHy5nkH+sDp7rEwWsZEvsrE9kgAAAABIfYoqXvfXHBIxs7dIYojQTHmlTbZVbVhOsO4nd6I1zd6uLVI6UKozUndEI4kiqA2WSlx3lyxtUApHNmyIKS6pGtH1gL9r5yHuN34z9w2fxds5ljPFfocthn9SOvnIlpZY+z8cVj+ofizXW/VLiDuv1i1c078G7QtT4npU0x6Tzyt9voSpAbSH/nfZmeht741yGr1naU5j2EjGL7aVS5H5bWyBSk4mo2fhSjFOVwVY6yw7Kb6CAxq9xB6Y8Ql5gXAukipLp2YdR4bsv7IFM4J7EJdKAl7Op/pn3OxAaK3GEX9sVPTDU0k8rZ+8VUnULi9k1syT1VRNrdLvpkwvmgYPigfCNejdCmETBD8olTSmeaMj8yHD661OaD5TRv+wUTh8BAcLWnmDEeG/WjNQcWc635MwdA/ccqcicb7yC+clQShEa//0hKkvxSymHgEFrvwqZ+PUIDj1RMAvVwf+nox9XBGJEKP1EiXQQ2HGnch+T0LpQeFPY9eeAO9gTh7rq7NYeowVVc622J0dGY4c+glwCkvKkHN5hxBxjHa7ADHPw4cQAaOB7yuhw22EuDx+MzFmpdDg8GJTZGiwtJVcu6r5uFoOjHje0oVvUnM+Dq2BeoT0YlcV/6hqH/syKOLk4NI+mOml9dTcFKDTd4AWQjfqKc0uLXm9iqglLtU7r7XK39c+nkH1tRoa+gHjcox8FhQ8FRddz+9Qe16zfok1047Ebhx8dNS1fshBeyMaLBEwAUHLWY7wATyZ5Cw3Ro4KS5yeuGjggF5DB9PLS+gykNuR/0NZYGAARvRPI+z2t4t/WM5PL2EOBxJ5SjxdHwjmyuqO7lFG9nh69FvwnjBA95NylEUHpQuv1k2mE0C7rYRyhXV0KgSAmKR1HKpXgm8SNHst2qC+N3BfFZeibi/8jDEzNwQG1hJ9ffa4T3EgosnxcRMkpeRsYXeMH47rpCYDyld3quxAMK21yWueWXAntmdBAbzAB6WMRnBJDokuT28W5G8kYb5/E32rJowP4S+3qHAzO6DwtS2rjvj+00xCJI4hYS1akyVJLGDL7t8A1JeqN7Cxc9V7TpQ8jHDKBpayA1gjs6wqcpPVyYCRDtnmYYQhSvLWGeSYCFt3e8MrSvRzQ6oqDqg6oOo/5JazocellnB3i2Qagu/cz+zCGvmoVjLmb9B94nLNelbEGMYAAYJmIQ0SxkRtxxoEt+1YwW0NXq5byYzmjzOt5U7/zXFTt0FBi2eDw2ESUxJAY1Z1pn91bgSikN+dvTUWrHMDBgHN4uGveBjl0bbqmfc1xDNUqxiFDFsx4RbUQgMmr5w9rWkCpJFt0owiF3GVuLOpM3jqN8odPyK8X0QrgGMvGc1toHdB2gZkccniS/6JOQurcge4bmYgNyERBvkrRgxG6e9tX2CeraMPIHMHbFKX9Gs4/VBUKLK+SEkjG1QjM5i92cWYhuWLvfGathkqELXL6+FA1ocC79k9OwX50BOguZi1z42VyHfX5QnyCG0+p9yPTsQlEp4AeAFryU0VxWda+HDQ90uSXMJyEreW0bENniLfK1M6s9cApokQctq0S3xmQ+FX4KiL8/SYyrzXk7oEJKwUt5ktaTOyL+MYTecSLu3DXzhRnP5fR+KqwEpHqAw9CEXs5dghlykEUrzDUOMelZ8KB6Vhirk2SHEaoS37/V/4vR/0SgKx4nm3PSuSBkzXX31CTIZn/n6Nr+MJpKz0qxzToitEpCQq5/ssZ8qVfsxpjsgCpVEaM3tXNZG77QcEWnUGcrp2iiOhOtg6b1vy9dUxHTVT4r5W9KqwPMoRl52611c/mBsE/q3h7B6Nc9MGb7dsx+qcw1AbK4+aBybW4ESFJ6yQVVJ9ltJHSrSrCYNmBZMCS0gksiOCw+H7Un6WBi1PRllcDkzKKepVmn+bT/5H74N7fC/XjcDDoXco4BSC2D9zXB5rbZDN4Musiax+FORXP1ov4azWx2hEmGxmtygLKNCg8PoHO+BWKHl1Zf3BLxjM/vRLuZcm0+XJ0wEIKuTT12/D6ZIAisBmVm1Tu/D3JawEh+l6Z1WeKWYtVMach49FtilFhEYA8kkslY3hXD2uTx2rIkk3OFKIK0fyC4sOmcoCoPsTAwBAluOC2gYh4KhpzXIheudh0n/1VrBjqDvdlq+ZTh33BZ0NZZAv7J/AhqcAE+0BXuew0a8zFbFPC5keV4Yjf1yhq39oxJlYe14n6CvNtoggDQptkKXkLQABPyIaEwr8M/m4TIeJkJEAK2N0RcMyt2uik2zQAPQxkWQAAAAAAAAEVYSUbYAAAASUkqAAgAAAAGABIBAwABAAAAAQAAABoBBQABAAAAVgAAABsBBQABAAAAXgAAACgBAwABAAAAAgAAADEBAgARAAAAZgAAAGmHBAABAAAAeAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAABQAAkAcABAAAADAyMzABoAMAAQAAAAEAAAACoAQAAQAAACoDAAADoAQAAQAAABcBAAAFoAQAAQAAALoAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAA`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`172`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Review the new icon preview. To remove the icon, click the `),b(`strong`,null,`X`),w(` button next to the preview.`),b(`br`),b(`img`,{width:`500`,alt:``,src:`data:image/webp;base64,UklGRg4NAABXRUJQVlA4WAoAAAAIAAAAKQMAFgEAVlA4IBAMAABwcQCdASoqAxcBPzGYwVknJSmmINDI2TYmCelu4XYBGS1zz8bH/M7trnlNOP3arJiPK/+D7df9r01ob9AFH0y9YATvPeg8rD7f3xerWqgHX/9bydDXP9K3x5Xm6SMeI0kY8RpIx4jSRjxGkjHiNJGPEaSMeI0kY8RpIx4jSRjxGkjHiIpetKYCZS6Iajqs9OelO8yypQkiIMoGT72ZZ75UHCLqSQ451DU76oOEXUkG16/4A4NGO1ogJJu7hcAU1AeWsY8RpIx4jSRjxGkjHiNJIiXpy9c4/0rfHlebpIx4jSRjxGkjHiNJisrvSgeBmUyDwKptH0xVF2V07RYNwMSuwuWQ0KLjpF71SO59q/fqKGI3XgJawE72qTFz9qn8qxMWXLkL1jLSpRaxjxGkjHiNJGPEaSREvTRu8nwx/RUlDekP3ano53/MEdjQfk4gXUpfHk9N39NOF6QgtFADCP26DEbbiZlO/EPzGYjBSfJT32Tf0SsUs5IuP9K3x5Xm6SMeJpBj9DBHovC1ABz0DslkrkwPLja++tCOOQ7NHhd88MJyqbsuXr1pTA3Y3x5Xm6SMeI0kY8RpMVld8Dq9ErDVDaoJwUFWVhVX/k1iXRKn2cGOIIc974Wmemy3CtRCMj7MhK8Q+VPWQNZp5vK83SRjxGkjHiNJGa9Um5C29xjhwSnKEJ8svcsPkc8eempHePglCxZiTKC1IL/SFJsxpYKYfDBurM5awqEk8G82pGnn5CsLj/St8eV5ukjHiNJGa9Unmxezg/250eKQOjGJqj0J6aiogi+XpezJmJpIx4jSRjxGkjHiaQY/6PAZ0UPJPti2bErlczAeyyFURfrIz7AqrheKuY7LyqxZYlmFTp1M4agQSMeI0kY8RpIx4jTp0PllGO5oGacJVJigmAzytQgqXSgovJf2XdNrPCOLCoemg+rGwmEI8mriV4rx4Q+s96rt4efozDxXzoLTXur4d7FsXBaAJDph2CCpCJFzIAujFrQ8zvMQ4D5nqdDy1jHiNJGPEaSMgFCSEQRB+imPuGtxVW8y6t3L1GRh0xY7jd5Xm6SMeI0kY8Rp06Hy7l6OgFyVbKBk6eWsY8RpIx4jSRjxHGouoIhD4XPvZlnvlQcIupJDjnUNTvqg4RdSSHHOoams+EAT/A8tYx4jSRjxGkjHiNJGPEaSMeI0kY8RpIx4jSRjxGkjHiNJGPEaSMeI0kY8Ro2AAP7/IOWgCkAAYQBKJ7aPzQNJ4yVxkAMETJyU5wx0qbsAVFOTRdfsj5EKTS5MRA5HNFisNYHFFkMKyNx4lR+QdH7b55NKJ6IT9hThBkmfS+Oygg+MJ+SopeCzsqPP26g+bLaO1tmWOI80slS2UbOgktKwqxjS155BzWwl9v5+wM3DUxgVvEjph3c/uQBslUreM5HcHNG4iFEPeqYocrQhLGn+uLsBpyK+kA6HNCq+hcIi5qpx64QPMSJiv6SpAxgAA0NsAIb7B2ACezHr1LZOaUqGko+SheHIL4LN5qui2A41hnMzyEe5i4+IBMRMMHMBhbBTvwZyXClTqQWdmTmA1iNycNPdyjqPwa5BR1l46F6opOHQAq20QemYjC1FdtGe6Dopfi6ktXWZrds/OdylozWV/C3qB5Z+vLJoFRMQFYvxUZ30LgiNv7+N+1z4xvQb/z+NxVfJ1hZG/lFDdTxqPSzfqqW7xpF19l1be2nsq3HgyP8WrGrSDfyoAYJrwA5Az5zUEqPfimPzKVZhFkG9U2bmKrz5ty0pAob89w8pMKLduLR4jtWiPIw5/YSJTABUYOt7Z1wPDn3pnPGO3SPhYzW5nnUKwwYwvlwAkrg0CP2En8u7J14kyF4JpIa6lqx/u6ziVTVyfYEAuzl02guDzK9CBuDxlry+9LhcBmIiqtXDyFsAKfulrejECNTJn8gc0EVzgzo7GE8014y160GyYh9aWPd7sbRJvNsblE0fRiJbmXdqBNWYQRmi7t1AiexQVuBrSoDnaSvpzT9m8Ub/HMrfCrdrkiEPF8vrOZZId567pXZI1kSoG3IBipD1cfS8z6QfxKAfcDSVZIsZvlVvpIUxUqOt+ccRvL9aN9H142yOKBK/JqEbgWPlVQkib0N5b5UvC0H7zx49PH4ptwLEbK9vdoVLKVDWap/WOZMgky3Ah/jBRwjwm4LPa70K5Cr/1cbvu93jilTHJ73jMXj/xqn3Uwjp4jehOuFl+EuwiumuL9S1cZLzhs6HyBFEOXlp9E2ehm6AAQEfwBvw7IgNJ8X8x9+hAWba8ZIz9pTcI16rBo3DGmK3Qrrwolr7kVnIwe3bx0WlcdnRbtE0gSCRUw65p3L95xhI1GfZIKt89tHPhJ3bYEAku2+x/TQqTG8I5K4zvvtJ3go/v/AlS1UALrRbAEi4RhoptyaPw36XwFjjrfusHPLm6WaN9qJ+sNr4npAKBuxd2gpeSkoU3yUgRxkBkhMwPRXL/0u+zkGTWqEDM8xWvhMZSkAZpzfOlY5JD1/5lXnyT2yNiRVIwAkO3eaGu7t2rnCaLl0Re4aSgSsErJE8YJoW2GtZjJASel03eAl02MHbuSQEpgvW/cW5G63w6wZmITp+zpOl5590iCR03uw3DEFXr2V01sgHdSkE97Xkp7N0f924pUxX/t/1WmXvH0/pg1o6zDdx8tVqyKEYFDS20MGQD/A3GX0Cj21IOEXCYKi1QUzahGIUhufzXD5USShaEai1bT5kPjm4cEs4qWoIs9zFkhVdk9KOiF8D3/dDWj4IPG9fhpxuhH/aOwgr3xAKRCp+i0pPpOY2IoZEEifpDzzNPjhSQHwL1pMzMY1qNi3etxVO3q40iIykXWJk3tpUv0BAGRVVFnCgVdaydZnyvypXQLz7V+KriggzisR96+1qfsAIN2qh1LaQOkhNfzKuHs1/4ItSgd+Jxh0YZ+1yr3/RYXR5ioXaq7Qr+mh54EuoeGtDpOO9pCFhJTDs/Po4Jz4aIrXrL4MwXbk/6qJmjVuPZlMcIpwSyAFx6fV0OAZ+tUd5xIIy3HpUqdW89WDDlcKozvoUdy/o86YEiw6ieBNxIAPwCO+wyJ7g484/oH1ernsyjwHP077KfidF0bCaYTIez/+nzJ878js/3nWDtD41kMyrb9DKnAShhyReIFgbCWcT88dN844kjOtRMxWcculqwZclpvtAMes2KwVQrAG5dkUi2r2p37+n9Jv84BCo9MpWMRVESL0fu0fzkrg1hkoV8dnf/nOgmDtFli4nFn87bOaXOeRgBkRK02C94JpgbZyZt4rg7aAezGe2opyGqZw2ob+cOxFU21BZr7tcoGdo+/jjvKgLrGVtleiGb5UoX3j3oBijX5X234KmRCE71ftxtj3Pdij7X7eSPB6Fvtb8FQSGZ+iXNv6ib0E+tACCQ8hOOvC7wTz/5TnsNteiWiIYOkolsEyyLuNPrbFgOM9LMmeBC+VIbQmjTh1/cXbEYKk8Vd1eGiHsLN9ojLetJcPkzb8QUCKCRU9ek9gNQquj8pI6GVFL2BrCjxDucyauUsagpVyk/yu5qEaOj/9cUhaE/DhHYE7LI5HHJ/jZ6YtkzZuZ+qhaHVxPUtvj1z2EuTHRmajrVrjcRLDz+g0T2Kow2aBFXZhajJC4KoV6h4DAFNPPeo5ka+mJa9TmGrIQqPzRR4K3+hvaNhnnuAeiB7YIvF1DI52vubG/xn6QDO4uX86kT4sQu5nYUrJ/Q4mdyBXDpGdD3c7tIIC/IZTnNOr9Wm3rRSSXulI1UcR8DEYSTGOtw6Kov40ndSJO3izgLhh5JTde2DTJBzLdwtCmCRL1XgElEPrwU2X0I/BDBvjbe16h0Cr9A3E58EAbJ6FP9qHTKD0eim8ckT9O6G/YI+guNLPET0sRLp75Dpn/OczGiHcOKe6AjdUMRX8+xz5oIPmMfZwhnpqKIP5cytmDQhSnhyGiX6lL0HY7qAT2xFP+kkrv+rRzMo9MPeqxoY6BmfpfgvpbnMgR8xdf5p8M7IayyMTLlmVdWtllCJol3Fmx0xp5TA/VJPimnlij3poHpPT1kk5Td6Adt1SggxCTDfXIxK5tOB3AAAAAGByVyq5es5+FeApACSMZGBr9CmwAAAAAAAAARVhJRtgAAABJSSoACAAAAAYAEgEDAAEAAAABAAAAGgEFAAEAAABWAAAAGwEFAAEAAABeAAAAKAEDAAEAAAACAAAAMQECABEAAABmAAAAaYcEAAEAAAB4AAAAAAAAAGAAAAABAAAAYAAAAAEAAABQYWludC5ORVQgNS4xLjExAAAFAACQBwAEAAAAMDIzMAGgAwABAAAAAQAAAAKgBAABAAAAKgMAAAOgBAABAAAAFwEAAAWgBAABAAAAugAAAAAAAAACAAEAAgAEAAAAUjk4AAIABwAEAAAAMDEwMAAAAAA=`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`172`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp details, including the new icon(s).`)])],-1),t[118]||=b(`h3`,null,`Change a Desktop’s wallpaper`,-1),t[119]||=b(`p`,null,`To change the wallpaper for a desktop, you can upload any wallpaper file that is supported by your browser. It will convert the wallpaper to PNG format and store it in RAWeb’s managed resources folder. You will see a preview of the uploaded wallpaper in the desktop’s properties dialog before saving the changes.`,-1),t[120]||=b(`p`,null,`Light mode and dark mode wallpaper can be specified separately. If only light mode wallpaper is specified, RAWeb will also use it for dark mode. Most workspace clients only support light mode.`,-1),t[121]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Click the desktop for which you want to change the wallpaper.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Wallpaper`),w(` group, click the `),b(`strong`,null,`Select wallpaper`),w(` button for either light mode or dark mode. The browser will show a prompt to upload an image.`),b(`br`),b(`img`,{width:`500`,alt:``,src:ea,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`269`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Review the new wallpaper preview. To remove the wallpaper, click the `),b(`strong`,null,`X`),w(` button next to the preview.`),b(`br`),b(`img`,{width:`500`,alt:``,src:ta,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`269`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the desktop details, including the new wallpaper.`)])],-1),t[122]||=b(`h3`,null,`Configure folders (resource groups)`,-1),t[123]||=b(`p`,null,`RAWeb allows you to specify one or more folders in which a managed file resource appears. This allows you to organize your RemoteApps and desktops into different sections in the web interface and workspace clients.`,-1),E(n,{severity:`caution`,title:`Workspace client limitations`},{default:N(()=>[...t[2]||=[w(` Resources may not appear in folders in all workspace clients. Some clients only support showing resources in a single folder, some clients show all resources in a default folder, and some clients support showing resources in multiple folders. Some clients may only show RemoteApp resources in folders and show desktop resources in a default folder. `,-1)]]),_:1}),t[124]||=f(`<ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the resource for which you want to configure folders.</li><li>In the <strong>Advanced</strong> group, click the <strong>Manage virtual folders</strong> button.</li><li>In the <strong>Manage virtual folders</strong> dialog, you can specify one or more folders for the resource. If you specify multiple folders, the resource will appear in each specified folder. Click <strong>OK</strong> to save the folder configuration.</li><li>Click <strong>OK</strong> to save the RemoteApp or desktop details.</li></ol><h3>Configure file type associations</h3>`,2),b(`p`,null,[t[4]||=w(`See `,-1),E(r,{to:`/docs/publish-resources/file-type-associations/#managed-resource-file-type-associations`},{default:N(()=>[...t[3]||=[w(`Add file type associations to managed resources`,-1)]]),_:1}),t[5]||=w(` for instructions on how to configure file type associations for managed RemoteApps.`,-1)]),t[125]||=b(`h3`,null,`Configure user and group access`,-1),b(`p`,null,[t[7]||=w(`See `,-1),E(r,{to:`/docs/publish-resources/resource-folder-permissions/#managed-resources`},{default:N(()=>[...t[6]||=[w(`Configuring user-based and group‐based access to resources`,-1)]]),_:1}),t[8]||=w(` for instructions on how to configure user and group access for managed RemoteApps.`,-1)]),t[126]||=b(`h3`,{id:`manage-rdp-file-properties`},`Customize individual RDP file properties`,-1),t[127]||=b(`p`,null,`RAWeb allows you to customize most RDP file properties for managed resources. This allows you to optimize the experience for individual RemoteApps and desktops.`,-1),b(`ol`,null,[t[15]||=b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)],-1),t[16]||=b(`li`,null,`Click the resource for which you want to configure RDP file properties.`,-1),t[17]||=b(`li`,null,[w(`In the `),b(`strong`,null,`Advanced`),w(` group, click the `),b(`strong`,null,`Edit RDP file`),w(` button.`)],-1),b(`li`,null,[t[10]||=w(`You will see a dialog where you can edit supported RDP file properties. Properties related to settings that are available in the main RemoteApp properties dialog are disabled in this dialog. If you want to test the properties before you save them, click the `,-1),t[11]||=b(`strong`,null,`Download`,-1),t[12]||=w(` button to download a test RDP file.`,-1),t[13]||=b(`br`,null,null,-1),t[14]||=b(`img`,{width:`580`,alt:``,src:na,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`531`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(n,{severity:`information`,title:`Tip`},{default:N(()=>[...t[9]||=[w(` Place your mouse cursor over each property label to view a description and possible values. `,-1)]]),_:1})]),t[18]||=b(`li`,null,[w(`After making your changes, click `),b(`strong`,null,`OK`),w(` to confirm the specified RDP file properties.`)],-1),t[19]||=b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp or desktop details.`)],-1)]),t[128]||=b(`h3`,{id:`wake-on-lan`},`Configure Wake-on-LAN`,-1),t[129]||=b(`p`,null,[w(`A terminal server that is asleep or powered off cannot accept connections. If you configure a MAC address for a managed file resource, RAWeb shows a `),b(`strong`,null,`Wake up`),w(` option in the resource’s context menu, and users can start the machine themselves instead of waiting for someone with physical access to press the power button.`)],-1),t[130]||=b(`p`,null,`This is useful for several scenarios, including:`,-1),t[131]||=b(`ul`,null,[b(`li`,null,`individual workstations that typically shut down at the end of the work day,`),b(`li`,null,`lab or test machines that only need to be available on demand,`),b(`li`,null,`workstations that typically remain powered on but were shut down due to a power outage, and`),b(`li`,null,`any device where leaving it powered on around the clock is a waste of energy.`)],-1),E(n,{severity:`attention`,title:`Managed file resources only`},{default:N(()=>[...t[20]||=[b(`p`,null,[w(`Wake-on-LAN is only available for managed file resources (`),b(`code`,null,`.resource`),w(` and `),b(`code`,null,`.tsresource`),w(` files). It is not available for registry RemoteApps, the host system desktop, or standard RDP files. To create a managed resource, upload an RDP file to RAWeb’s web interface according to the instructions in this section.`)],-1),b(`p`,null,`Registry resources and the host system desktop are hosted by the RAWeb server itself. If that machine is powered off, RAWeb is offline too, so there would be nothing running to send the wake-up signal. For this reason, RAWeb does not store a MAC address for them at all.`,-1),b(`p`,null,[w(`For information about how Wake-on-LAN works, see `),b(`a`,{href:`https://superuser.com/a/510414/1075976`,target:`_blank`,rel:`noopener noreferrer`},`this explainer on Super User`),w(` and `),b(`a`,{href:`https://en.wikipedia.org/wiki/Wake-on-LAN`,target:`_blank`,rel:`noopener noreferrer`},`the Wikipedia page`),w(`.`)],-1)]]),_:1}),t[132]||=f(`<h4>Prepare the device</h4><p>Configuring the MAC address in RAWeb only tells RAWeb where to send the signal. The target device must be set up to act on it:</p><ol><li>In the device’s UEFI/BIOS setup, enable Wake-on-LAN. Depending on the vendor, the setting may be called <em>Wake on LAN</em>, <em>Wake on PCIe</em>, <em>Power on by PCI-E</em>, <em>Resume by LAN</em>, or something similar.</li><li>In Windows on that device, open <strong>Device Manager</strong>, find the network adapter under <strong>Network adapters</strong>, and open its properties. <ul><li>On the <strong>Power Management</strong> tab, enable <strong>Allow this device to wake the computer</strong>. Enabling <strong>Only allow a magic packet to wake the computer</strong> is recommended so that ordinary network traffic does not also wake the machine.</li><li>On the <strong>Advanced</strong> tab, make sure any <strong>Wake on Magic Packet</strong> setting is enabled.</li></ul></li><li>On some devices, you may need to disable Windows Fast Startup (<strong>Control Panel</strong> » <strong>Power Options</strong> » <strong>Choose what the power buttons do</strong> » <strong>Turn on fast startup</strong>). For more information, see <a href="https://learn.microsoft.com/en-us/troubleshoot/windows-client/setup-upgrade-and-drivers/wake-on-lan-feature" target="_blank" rel="noopener noreferrer">Microsoft’s documentation</a>.</li></ol>`,3),E(n,{severity:`caution`,title:`Same network required`},{default:N(()=>[...t[21]||=[b(`p`,null,`The wake-up signal is a broadcast. RAWeb sends it both to the limited broadcast address and to the directed broadcast address of every network to which the RAWeb server is attached, but routers do not forward broadcasts between networks by default. In practice, the RAWeb server must share a network with the device it is waking. If the device is on a different subnet or VLAN, you will need to configure the intervening router to forward directed broadcasts from the machine with RAWeb. If your users usually connect to a VPN in order to the reach the device, and RAWeb is outside of the network used by the VPN, you must also connect the machine that hosts RAWeb to the VPN in order to wake the device.`,-1)]]),_:1}),t[133]||=b(`h4`,null,`Find the MAC address`,-1),t[134]||=b(`p`,null,`The MAC address identifies a single network adapter, so take care to read it from the adapter the device actually uses to reach the network. A machine with both wired and wireless adapters has a different MAC address for each, and only the wired one is normally usable for Wake-on-LAN.`,-1),t[135]||=b(`p`,null,`On the device itself, open a Command Prompt or PowerShell window and run:`,-1),E(i,{code:`getmac /v
`}),t[136]||=b(`p`,null,[w(`The `),b(`strong`,null,`Physical Address`),w(` column lists the MAC address of each adapter, and the `),b(`strong`,null,`Connection Name`),w(` and `),b(`strong`,null,`Network Adapter`),w(` columns identify the specific network adapter. Use the MAC address of the wired Ethernet adapter that is connected to the network.`)],-1),t[137]||=b(`p`,null,`To read the address from the RAWeb server’s host machine instead:`,-1),b(`ol`,null,[t[23]||=b(`li`,null,[b(`p`,null,`Connect to the RAWeb server’s host machine.`)],-1),t[24]||=b(`li`,null,[b(`p`,null,`From the RAWeb server’s host machine. use RDP to connect to device for which you need a MAC address. Connecting at least once causes it to appear in the server’s ARP cache`)],-1),b(`li`,null,[t[22]||=b(`p`,null,`From a Command Prompt or PowerShell, run:`,-1),E(i,{code:`arp -a
`})]),t[25]||=b(`li`,null,[b(`p`,null,`Look up the device’s IP address in the output and read its physical address. This only works accurately while the device is still awake and on the same network as the server.`)],-1)]),E(n,{severity:`caution`,title:`Ignore virtual adapters`},{default:N(()=>[...t[26]||=[b(`p`,null,[w(`Hyper-V, VPN clients, WSL, and Docker each add virtual network adapters with their own MAC addresses. A magic packet sent to a virtual adapter’s address will never wake the physical machine. If `),b(`code`,null,`getmac /v`),w(` lists adapters with names such as `),b(`em`,null,`vEthernet`),w(`, `),b(`em`,null,`Hyper-V`),w(`, or `),b(`em`,null,`TAP`),w(`, skip them.`)],-1)]]),_:1}),t[138]||=f(`<h4>Configure the MAC address in RAWeb</h4><ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the RemoteApp or desktop for which you want to configure Wake-on-LAN.</li><li>Enter the address in the <strong>MAC address (Wake-on-LAN)</strong> field. You can type it in any common format; <code>00:1a:2b:3c:4d:5e</code>, <code>00-1A-2B-3C-4D-5E</code>, or <code>001a2b3c4d5e</code> all work. RAWeb converts it to lowercase colon-separated pairs when you leave the field, which is the form it stores.</li><li>Click <strong>OK</strong> to save the resource details.</li></ol><p>To stop offering Wake-on-LAN for a resource, clear the field and save. The <strong>Wake up</strong> option will disappear from the resource’s context menu.</p><p>You can also set the MAC address when you first add a managed file resource. The field appears in the <strong>Add new RemoteApp</strong> and <strong>Add new Desktop</strong> dialogs.</p>`,4),E(n,{severity:`information`,title:`Tip`},{default:N(()=>[...t[27]||=[b(`p`,null,[w(`RAWeb cannot verify that a MAC address is correct, only that it is well-formed. After configuring one, put the device to sleep and use `),b(`strong`,null,`Wake up`),w(` from the web interface to confirm the whole Wake-on-LAN process works before telling users to rely on it.`)],-1)]]),_:1}),t[139]||=f(`<h3 id="server-keyboard-layout">Configure the server keyboard layout</h3><p>RDP is not independent of keyboard layout, so the remote desktop proxy service (guacd) needs to know the keyboard layout configured on the terminal server in order to translate key presses correctly. If the layout is wrong, some keys may produce the wrong character or nothing at all.</p><p>For managed file resources, the server keyboard layout is not known automatically since the RDP file can point to any terminal server. You can set it explicitly in the <strong>Advanced</strong> group of the resource’s properties:</p><ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the RemoteApp or desktop for which you want to configure the server keyboard layout.</li><li>In the <strong>Advanced</strong> group, choose the layout from the <strong>Server keyboard layout</strong> dropdown. Choose the layout that matches the keyboard layout configured on the terminal server, not the layout of the device the user is connecting from.</li><li>Click <strong>OK</strong> to save the resource details.</li></ol>`,4),E(n,{severity:`information`,title:`Tip`},{default:N(()=>[...t[28]||=[b(`p`,null,[w(`If you leave `),b(`strong`,null,`Server keyboard layout`),w(` set to `),b(`strong`,null,`Not set`),w(`, users will be prompted to choose a layout the first time they connect to the resource from the web client. Their choice is only remembered in their browser and does not change the resource’s configuration.`)],-1)]]),_:1}),t[140]||=b(`p`,null,`Configuring the server keyboard layout only affects the web client. It has no effect on native RDP clients, which can directly share the exact client keyboard layout information with the terminal server.`,-1),t[141]||=b(`p`,null,[w(`This setting is only available for managed file resources. Registry RemoteApps and the host system desktop run on the RAWeb server itself, so RAWeb automatically detects and uses that server’s own configured keyboard layout for them instead; see `),b(`a`,{href:`docs/publish-resources/#managed-registry-resources`},`Registry RemoteApps and desktop`),w(` and `),b(`a`,{href:`docs/publish-resources/#host-system-desktop`},`Host system desktop`),w(`. Standard RDP files have no properties editor, so users connecting to them are always prompted to choose a layout in the web client.`)],-1),b(`p`,null,[t[30]||=w(`See `,-1),E(r,{to:`/docs/web-client/#server-keyboard-layout`},{default:N(()=>[...t[29]||=[w(`Choosing a server keyboard layout`,-1)]]),_:1}),t[31]||=w(` for the user-facing side of this: how users are prompted, and how they can change the layout from the web client’s control panel.`,-1)]),t[142]||=b(`h3`,null,`Remove a managed file resource`,-1),t[143]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Select the RemoteApp or desktop you want to delete.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Danger zone`),w(` group, click the `),b(`strong`,null,`Remove RemoteApp`),w(` or `),b(`strong`,null,`Remove desktop`),w(` button.`),b(`br`),b(`img`,{width:`500`,alt:``,src:ra,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})])],-1),t[144]||=b(`h2`,{id:`managed-registry-resources`},`Registry RemoteApps (managed registry resources)`,-1),t[145]||=b(`p`,null,[w(`RAWeb can publish RDP files from `),b(`code`,null,`HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Terminal Server\\CentralPublishedResources`),w(`. Only applications with the `),b(`code`,null,`ShowInPortal`),w(` DWORD set to `),b(`code`,null,`1`),w(` will be published.`)],-1),E(n,{severity:`attention`,title:`Secure context required`},{default:N(()=>[...t[32]||=[w(` The resources manager requires a secure context (HTTPS). Make sure you access RAWeb's web interface via HTTPS in order to upload, edit, or delete registry resources. `,-1),b(`br`,null,null,-1),b(`br`,null,null,-1),w(` If you cannot access RAWeb via HTTPS, you may access RAWeb from `,-1),b(`code`,null,`localhost`,-1),w(` (http://localhost/RAWeb) via any browser based on Chromium or Firefox on the host server – they treat localhost as a secure context. `,-1)]]),_:1}),t[146]||=b(`p`,null,`To add a new RemoteApp, sign in to RAWeb’s web interface with an administrator account and follow these steps:`,-1),t[147]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab. `),b(`br`),w(` In addition to any uploaded managed file resources, You will see a list of RemoteApps currently listed in `),b(`code`,null,`HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Terminal Server\\TSAppAllowList\\Applications`),w(`. Resources from the registry are denoted by the lack of a superscript lowercase greek letter `),b(`em`,null,`phi`),w(` (φ) after the resource name. By default, if an app is not listed here, it will not be possible to remotely connect to it.`),b(`br`),b(`img`,{width:`700`,alt:``,src:Qi,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`544`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`To add a new RemoteApp, click the `),b(`strong`,null,`Add new RemoteApp`),w(` button at the top left of the page to open the app discovery dialog.`),b(`br`),w(` You will see a list of apps that RAWeb was able to discover on the server. RAWeb lists all packaged apps and any shortcut included in the system-wide Start Menu folder.`),b(`br`),b(`img`,{width:`400`,alt:``,src:ia,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`573`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click the app you want to add. You will see a pre-populated `),b(`strong`,null,`Add new RemoteApp`),w(` dialog.`),b(`br`),b(`img`,{width:`500`,alt:``,src:aa,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Configure the properties as desired. Make sure that `),b(`strong`,null,`Show in web interface and workspace feeds`),w(` is set to `),b(`strong`,null,`Yes`),w(`. Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp details to the registry.`)])],-1),t[148]||=f(`<h3>Change the RemoteApp icon</h3><p>To change the icon for a registry RemoteApp, you need to know the path to an icon file on the terminal server. You can use any <code>.exe</code>, <code>.dll</code>, <code>.ico</code>, <code>.png</code>, <code>.jpg</code>, <code>.jpeg</code>, <code>.bmp</code>, or <code>.gif</code> source on the server.</p>`,2),t[149]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Click the RemoteApp for which you want to change the icon.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Icon`),w(` group, click the `),b(`strong`,null,`Select icon`),w(` button.`),b(`br`),b(`img`,{width:`500`,alt:``,src:oa,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Select icon`),w(` dialog, enter the full path to the icon file on the server. Press Enter/Return on your keyboard to load icons at that path. If you specify an `),b(`code`,null,`exe`),w(`, `),b(`code`,null,`dll`),w(`, or `),b(`code`,null,`ico`),w(` file with multiple contained icons, you will see multiple icons. Click the icon you want to use.`),b(`br`),b(`img`,{width:`600`,alt:``,src:sa,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`548`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp details.`)])],-1),t[150]||=b(`h3`,null,`Configure folders (resource groups)`,-1),t[151]||=b(`p`,null,`RAWeb allows you to specify one or more folders in which a RemoteApp appears. This allows you to organize your RemoteApps into different sections in the web interface and workspace clients.`,-1),E(n,{severity:`caution`,title:`Workspace client limitations`},{default:N(()=>[...t[33]||=[w(` Resources may not appear in folders in all workspace clients. Some clients only support showing resources in a single folder, some clients show all resources in a default folder, and some clients support showing resources in multiple folders. `,-1)]]),_:1}),t[152]||=f(`<ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the resource for which you want to configure folders.</li><li>In the <strong>Advanced</strong> group, click the <strong>Manage virtual folders</strong> button.</li><li>In the <strong>Manage virtual folders</strong> dialog, you can specify one or more folders for the resource. If you specify multiple folders, the resource will appear in each specified folder. Click <strong>OK</strong> to save the folder configuration.</li><li>Click <strong>OK</strong> to save the RemoteApp or desktop details.</li></ol><h3>Configure file type associations</h3>`,2),b(`p`,null,[t[35]||=w(`See `,-1),E(r,{to:`/docs/publish-resources/file-type-associations/#managed-resource-file-type-associations`},{default:N(()=>[...t[34]||=[w(`Add file type associations to managed resources`,-1)]]),_:1}),t[36]||=w(` for instructions on how to configure file type associations for registry RemoteApps.`,-1)]),t[153]||=b(`h3`,null,`Configure user and group access`,-1),b(`p`,null,[t[38]||=w(`See `,-1),E(r,{to:`/docs/publish-resources/resource-folder-permissions/#managed-resources`},{default:N(()=>[...t[37]||=[w(`Configuring user-based and group‐based access to resources`,-1)]]),_:1}),t[39]||=w(` for instructions on how to configure user and group access for registry RemoteApps.`,-1)]),t[154]||=b(`h3`,null,`Customize individual RDP file properties`,-1),t[155]||=b(`p`,null,`RAWeb allows you to customize most RDP file properties for managed resources. This allows you to optimize the experience for individual RemoteApps and desktops.`,-1),E(n,{severity:`caution`},{default:N(()=>[b(`p`,null,[t[41]||=w(`Properties will be ignored and possibly overwritten for any properties specified in the policy: `,-1),E(r,{to:`/docs/policies/inject-rdp-properties/`},{default:N(()=>[...t[40]||=[w(`Add additional RDP file properties to RemoteApps listed in the registry`,-1)]]),_:1}),t[42]||=w(`.`,-1)])]),_:1}),b(`ol`,null,[t[55]||=b(`li`,null,[b(`p`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)])],-1),t[56]||=b(`li`,null,[b(`p`,null,`Click the RemoteApp for which you want to configure RDP file properties.`)],-1),b(`li`,null,[t[52]||=b(`p`,null,[w(`In the `),b(`strong`,null,`Advanced`),w(` group, click the `),b(`strong`,null,`Edit RDP file`),w(` button.`)],-1),E(n,{severity:`attention`},{default:N(()=>[b(`p`,null,[t[44]||=w(`If you do not see the `,-1),t[45]||=b(`strong`,null,`Edit RDP file`,-1),t[46]||=w(` button, make sure the `,-1),E(r,{to:`/docs/policies/centralized-publishing/`},{default:N(()=>[...t[43]||=[w(`Use a dedicated collection for RemoteApps in the registry instead of the global list`,-1)]]),_:1}),t[47]||=w(` policy is set to `,-1),t[48]||=b(`strong`,null,`Disabled`,-1),t[49]||=w(` or `,-1),t[50]||=b(`strong`,null,`Not configured`,-1),t[51]||=w(`.`,-1)])]),_:1})]),b(`li`,null,[t[54]||=b(`p`,null,[w(`You will see a dialog where you can edit supported RDP file properties. Properties related to settings that are available in the main RemoteApp properties dialog are disabled in this dialog. If you want to test the properties before you save them, click the `),b(`strong`,null,`Download`),w(` button to download a test RDP file.`),b(`br`),b(`img`,{width:`580`,alt:``,src:na,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`531`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),E(n,{severity:`information`,title:`Tip`},{default:N(()=>[...t[53]||=[w(` Place your mouse cursor over each property label to view a description and possible values. `,-1)]]),_:1})]),t[57]||=b(`li`,null,[b(`p`,null,[w(`After making your changes, click `),b(`strong`,null,`OK`),w(` to confirm the specified RDP file properties.`)])],-1),t[58]||=b(`li`,null,[b(`p`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp details.`)])],-1)]),t[156]||=b(`p`,null,[w(`The `),b(`strong`,null,`Advanced`),w(` group also shows a `),b(`strong`,null,`Server keyboard layout`),w(` field, but it is not editable here. Registry RemoteApps run on the RAWeb server itself, so RAWeb always uses that server’s own automatically detected keyboard layout for guacd connections. See `),b(`a`,{href:`docs/publish-resources/#server-keyboard-layout`},`Configure the server keyboard layout`),w(` for details.`)],-1),t[157]||=b(`h3`,null,`Remove a RemoteApp from the registry`,-1),t[158]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Select the RemoteApp you want to delete.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Danger zone`),w(` group, click the `),b(`strong`,null,`Remove RemoteApp`),w(` button.`),b(`br`),b(`img`,{width:`500`,alt:``,src:ra,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})])],-1),t[159]||=b(`h2`,{id:`remoteapp-tool`},`Registry RemoteApps via RemoteApp Tool (deprecated)`,-1),t[160]||=b(`p`,null,[w(`RAWeb can publish RDP files from `),b(`code`,null,`HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Terminal Server\\TSAppAllowList\\Applications`),w(`. Only applications with the `),b(`code`,null,`ShowInTSWA`),w(` DWORD set to `),b(`code`,null,`1`),w(` will be published. This behavior is not the preferred method of adding registry RemoteApps, and support may be removed in a future release. Use the RemoteApps and desktops manager in RAWeb’s web interface instead.`)],-1),E(n,{severity:`attention`,title:`Policy configuration required`},{default:N(()=>[b(`p`,null,[t[60]||=w(`You must set the `,-1),E(r,{to:`/docs/policies/centralized-publishing/`},{default:N(()=>[...t[59]||=[w(`Use a dedicated collection for RemoteApps in the registry instead of the global list`,-1)]]),_:1}),t[61]||=w(` policy to `,-1),t[62]||=b(`strong`,null,`Disabled`,-1),t[63]||=w(` in order for RAWeb to publish RemoteApps from the registry path `,-1),t[64]||=b(`code`,null,`HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Terminal Server\\TSAppAllowList\\Applications`,-1),t[65]||=w(`.`,-1)])]),_:1}),t[161]||=b(`p`,null,[w(`Use `),b(`a`,{href:`https://github.com/kimmknight/remoteapptool`,target:`_blank`,rel:`noopener noreferrer`},`RemoteApp Tool`),w(` to add, remove, and configure RemoteApps in the registry.`)],-1),b(`ol`,null,[t[75]||=b(`li`,null,[w(`Open `),b(`strong`,null,`RemoteApp Tool`),w(`.`)],-1),t[76]||=b(`li`,null,[w(`Click the green plus icon in the bottom-left corner to `),b(`strong`,null,`Add a new RemoteApp`),w(`. Find the executable for the application you want to add.`),b(`br`),b(`img`,{width:`400`,alt:``,src:ca,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`269`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[77]||=b(`li`,null,[w(`The application you added should now appear in the list of applications. `),b(`strong`,null,`Double click`),w(` it in the list to configure the properties.`)],-1),b(`li`,null,[t[67]||=w(`Set `,-1),t[68]||=b(`strong`,null,`TSWebAccess`,-1),t[69]||=w(` to `,-1),t[70]||=b(`strong`,null,`Yes`,-1),t[71]||=w(`. You may configure other options as well. Remember to click `,-1),t[72]||=b(`strong`,null,`Save`,-1),t[73]||=w(` when you are finished.`,-1),E(n,null,{default:N(()=>[...t[66]||=[w(` Make sure `,-1),b(`b`,null,`Command line option`,-1),w(` is set to `,-1),b(`b`,null,`Optional`,-1),w(` or `,-1),b(`b`,null,`Enforced`,-1),w(` to allow `,-1),b(`a`,{href:`/docs/publish-resources/file-type-associations`},`file type associations`,-1),w(` to work. `,-1)]]),_:1}),t[74]||=b(`img`,{width:`400`,alt:`image`,src:la,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`393`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1)])]),t[162]||=b(`p`,null,`The application should now appear in RAWeb.`,-1),t[163]||=b(`h2`,{id:`host-system-desktop`},`Host system desktop`,-1),t[164]||=b(`p`,null,`RAWeb can also publish the host system’s desktop as a managed resource. This allows users to connect to the RAWeb host server’s desktop via RAWeb.`,-1),t[165]||=b(`p`,null,`As an added benefit, because the desktop is on the host server, RAWeb can detect and use the host server’s wallpaper as the desktop wallpaper in RAWeb’s web interface and workspace clients. For users who have set a different wallpaper, chosen a solid background, or enabled Windows spotlight, RAWeb will use the chosen desktop background for that user.`,-1),t[166]||=b(`p`,null,`Publishing the host system desktop also makes it easy to access any application that is not directly exposed as a RemoteApp.`,-1),E(n,{severity:`attention`,title:`Secure context required`},{default:N(()=>[...t[78]||=[w(` The resources manager requires a secure context (HTTPS). Make sure you access RAWeb's web interface via HTTPS in order to upload, edit, or delete resources. `,-1),b(`br`,null,null,-1),b(`br`,null,null,-1),w(` If you cannot access RAWeb via HTTPS, you may access RAWeb from `,-1),b(`code`,null,`localhost`,-1),w(` (http://localhost/RAWeb) via any browser based on Chromium or Firefox on the host server – they treat localhost as a secure context. `,-1)]]),_:1}),E(n,{severity:`attention`,title:`Policy configuration required`},{default:N(()=>[b(`p`,null,[t[80]||=w(`If you do not see the host system desktop in the resources manager, make sure the `,-1),E(r,{to:`/docs/policies/centralized-publishing/`},{default:N(()=>[...t[79]||=[w(`Use a dedicated collection for RemoteApps in the registry instead of the global list`,-1)]]),_:1}),t[81]||=w(` policy is set to `,-1),t[82]||=b(`strong`,null,`Disabled`,-1),t[83]||=w(` or `,-1),t[84]||=b(`strong`,null,`Not configured`,-1),t[85]||=w(`.`,-1)])]),_:1}),t[167]||=b(`p`,null,`To publish the host system desktop, follow these steps:`,-1),t[168]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab. `),b(`br`),w(` You will see a list of resources currently managed by RAWeb. `),b(`br`),b(`img`,{width:`700`,alt:``,src:ua,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`328`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Look for a desktop with the same name as the host system. In the above example, the host system is named `),b(`em`,null,`DC-CORE-1`),w(` and runs Windows Server 2025, so the desktop is named `),b(`em`,null,`DC-CORE-1`),w(` and shows the default Windows Server 2025 wallpaper. Click the desktop to open the desktop properties dialog. `),b(`br`),b(`img`,{width:`500`,alt:``,src:da,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`510`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Configure the properties as desired. Make sure that `),b(`strong`,null,`Show in web interface and workspace feeds`),w(` is set to `),b(`strong`,null,`Yes`),w(`. Click `),b(`strong`,null,`OK`),w(` to finish adding the resource.`)])],-1),t[169]||=b(`h3`,null,`Configure folders (resource groups)`,-1),t[170]||=b(`p`,null,`RAWeb allows you to specify one or more folders in which a desktop appears. This allows you to organize your desktops into different sections in the web interface and workspace clients.`,-1),E(n,{severity:`caution`,title:`Workspace client limitations`},{default:N(()=>[...t[86]||=[w(` Resources may not appear in folders in all workspace clients. Some clients only support showing resources in a single folder, some clients show all resources in a default folder, and some clients support showing resources in multiple folders. Some clients may only show RemoteApp resources in folders and show desktop resources in a default folder. `,-1)]]),_:1}),t[171]||=f(`<ol><li>Go to the <strong>Settings</strong> page and click the <strong>Resources</strong> tab.</li><li>Click the resource for which you want to configure folders.</li><li>In the <strong>Advanced</strong> group, click the <strong>Manage virtual folders</strong> button.</li><li>In the <strong>Manage virtual folders</strong> dialog, you can specify one or more folders for the resource. If you specify multiple folders, the resource will appear in each specified folder. Click <strong>OK</strong> to save the folder configuration.</li><li>Click <strong>OK</strong> to save the RemoteApp or desktop details.</li></ol><h3>Configure user and group access</h3>`,2),b(`p`,null,[t[88]||=w(`See `,-1),E(r,{to:`/docs/publish-resources/resource-folder-permissions/#managed-resources`},{default:N(()=>[...t[87]||=[w(`Configuring user-based and group‐based access to resources`,-1)]]),_:1}),t[89]||=w(` for instructions on how to configure user and group access for the system desktop. Review the section on managed resources.`,-1)]),t[172]||=b(`h3`,null,`Customize individual RDP file properties`,-1),t[173]||=b(`p`,null,`RAWeb allows you to customize most RDP file properties for the system desktop. This allows you to optimize the experience for clients connecting to the desktop.`,-1),b(`ol`,null,[t[96]||=b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)],-1),t[97]||=b(`li`,null,`Click the system desktop.`,-1),t[98]||=b(`li`,null,[w(`In the `),b(`strong`,null,`Advanced`),w(` group, click the `),b(`strong`,null,`Edit RDP file`),w(` button.`)],-1),b(`li`,null,[t[91]||=w(`You will see a dialog where you can edit supported RDP file properties. Properties related to settings that are available in the main system desktop properties dialog are disabled in this dialog. If you want to test the properties before you save them, click the `,-1),t[92]||=b(`strong`,null,`Download`,-1),t[93]||=w(` button to download a test RDP file.`,-1),t[94]||=b(`br`,null,null,-1),t[95]||=b(`img`,{width:`580`,alt:``,src:fa,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`470`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(n,{severity:`information`,title:`Tip`},{default:N(()=>[...t[90]||=[w(` Place your mouse cursor over each property label to view a description and possible values. `,-1)]]),_:1})]),t[99]||=b(`li`,null,[w(`After making your changes, click `),b(`strong`,null,`OK`),w(` to confirm the specified RDP file properties.`)],-1),t[100]||=b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the system desktop details.`)],-1)]),t[174]||=f(`<p>The <strong>Advanced</strong> group also shows a <strong>Server keyboard layout</strong> field, but it is not editable here. The built-in desktop runs on the RAWeb server itself, so RAWeb always uses that server’s own automatically detected keyboard layout for guacd connections. See <a href="docs/publish-resources/#server-keyboard-layout">Configure the server keyboard layout</a> for details.</p><h2 id="standard-rdp-files">Standard RDP files</h2><p>RDP files should be placed in <strong>C:\\Program Files\\RAWeb&lt;IIS Web Site Name&gt;&lt;Web Site Path&gt;&lt;version&gt;\\App_Data\\resources</strong>. Any RDP file in this folder will be automatically published.</p><p>You can create subfolders to sort your RemoteApps and desktops into groups. RemoteApps and desktops are organized into sections on the RAWeb web interface based on subfolder name.</p><p>To add icons, specify a <strong>.ico</strong> or <strong>.png</strong> file in with the same name as the <strong>.rdp</strong> file.</p><ul><li>.ico and .png icons are the only file types supported.</li><li>For RemoteApps, RAWeb will not serve an icon unless the width and height are the same.</li><li>For desktops, if the icon width and height are not the same, RAWeb will assume that the icon file represents the desktop wallpaper. When an icon is needed for the desktop, RAWeb will place the wallpaper into the blue rectangle section of Windows 11’s This PC icon. RAWeb will directly use the wallpaper on the devices tab of the web interface when the display mode is set to card.</li><li>RAWeb’s interface can use dark mode icons and wallpapers. Add “-dark” to the end of the icon name to specify a dark-mode icon or wallpaper.</li></ul>`,6),t[175]||=b(`img`,{width:`600`,alt:``,src:pa,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-overlay-corner-radius)`},height:`257`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[176]||=b(`br`,null,null,-1),t[177]||=b(`br`,null,null,-1),t[178]||=w(` You can also configure RAWeb to restrict which users see certain RDP files. `,-1),t[179]||=b(`h3`,null,`Configure security permissions`,-1),t[180]||=b(`p`,null,[w(`By default, the `),b(`strong`,null,`App_Data\\resources`),w(` folder can be read by any user in the `),b(`strong`,null,`Users`),w(` group.`)],-1),b(`p`,null,[t[102]||=w(`RAWeb uses standard Windows security descriptors when determining user access to files in the `,-1),t[103]||=b(`strong`,null,`App_Data\\resources`,-1),t[104]||=w(` folder. Configure security permissions via the security tab in the folder or files properties. For more information, see `,-1),E(r,{to:`/docs/publish-resources/resource-folder-permissions/#resource-folder-permissions`},{default:N(()=>[...t[101]||=[w(`Configuring user‐based access to resources in the resources folder`,-1)]]),_:1}),t[105]||=w(`.`,-1)]),t[181]||=b(`h4`,null,`Use folder-based permissions`,-1),b(`p`,null,[t[107]||=w(`You can optionally provide different RemoteApps and desktops to different users based on their username or group membership via `,-1),t[108]||=b(`strong`,null,`App_Data\\multiuser-resources`,-1),t[109]||=w(`. See `,-1),E(r,{to:`/docs/publish-resources/resource-folder-permissions/#multiuser-resources`},{default:N(()=>[...t[106]||=[w(`Configuring user and group access via folder-based permissions`,-1)]]),_:1}),t[110]||=w(`.`,-1)])])}}},ya=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/reconnect-no-resources-BnvpPSrB.webp`,ba=e({default:()=>wa,nav_title:()=>Ca,title:()=>Sa}),xa={class:`markdown-body`},Sa=`Automatic and manual reconnection via RAWeb/RDWebService.asmx endpoint (MS-RDWR)`,Ca=`Reconnection (MS-RDWR)`,wa={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Automatic and manual reconnection via RAWeb/RDWebService.asmx endpoint (MS-RDWR)`,nav_title:`Reconnection (MS-RDWR)`}}),(e,t)=>{let n=Q(`CodeBlock`);return z(),v(`div`,xa,[t[0]||=b(`p`,null,[b(`a`,{href:`https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdwr`,target:`_blank`,rel:`noopener noreferrer`},`Remote Desktop Workspace Runtime Protocol`),w(` (MS-RDWR) allows Windows to ask the server for RDP files to use to reconnect after RemoteApps lose their connection. When attempting to reconnect via the RemoteApp and Desktop Connections system tray icon, Windows will send a POST request to RAWeb’s `),b(`code`,null,`RDWebService.asmx`),w(` endpoint, requesting the list of reconnectable resources for the user.`)],-1),t[1]||=b(`p`,null,`RAWeb cannot support this feature because RAWeb does not track the resources a user has launched. Therefore, RAWeb cannot provide the list of reconnectable resources when Windows requests them.`,-1),t[2]||=b(`p`,null,[w(`RAWeb will always respond to the `),b(`code`,null,`RDWebService.asmx`),w(` request with the following response, indicating that there are no reconnectable resources.`)],-1),E(n,{class:`language-xml`,code:`<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetRDPFilesResponse xmlns="http://schemas.microsoft.com/ts/2010/09/rdweb">
      <GetRDPFilesResult>
        <version>8.0</version>
        <wkspRC></wkspRC>
      </GetRDPFilesResult>
    </GetRDPFilesResponse>
  </soap:Body>
</soap:Envelope>
`}),t[3]||=b(`p`,null,`When attempting to reconnect via the system tray icon, Windows RemoteApp and Desktop Connections will show the following error. This error is expected behavior when using RAWeb, and there is no workaround or way to suppress it. Please do not file bug reports about this behavior.`,-1),t[4]||=b(`img`,{width:`440`,alt:`RemoteApp and Desktop Connections Reconnection Error`,src:ya,height:`377`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1)])}}},Ta=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/security-dialog-button-B-9en8en.webp`,Ea=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/security-dialog-deny-DMH3CYD3.webp`,Da=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/c9c532ff-e8d5-4ad5-af84-2fe041d2a702-r6VI_DMW.png`,Oa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/fe9547ee-db4a-4b2f-a69d-a8ea2ab61498-CCbOcPfb.png`,ka=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/ff38c130-fae6-4302-a2bd-4f9420833368-DVr8Y7M-.png`,Aa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/df27a870-9830-42e9-b726-f0f413d5890e-CURbI1Wy.png`,ja=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/6dfffa48-ce9c-4f8d-8aed-ceb6f9753983-Dx6pTKqD.png`,Ma=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/f74bbe8c-b84d-4c86-80bc-98a55283e226-dbBcStEQ.png`,Na=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/c0ba7509-8dc4-41f0-9936-04a66a271a52-Bcd0jgVk.png`,Pa=e({default:()=>Ra,nav_title:()=>La,title:()=>Ia}),Fa={class:`markdown-body`},Ia=`Configuring user-based and group‐based access to resources`,La=`Security permissions`,Ra={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Configuring user-based and group‐based access to resources`,nav_title:`Security permissions`}}),(e,t)=>(z(),v(`div`,Fa,[t[1]||=f(`<p>RAWeb supports restricting visibility of managed resources to specific users or groups. Note that this does not prevent users from launching the RemoteApp or desktop if they know the name of the RemoteApp or desktop and how to modify RDP files. It only controls whether the RemoteApp or desktop is visible in RAWeb’s web interface and workspace feeds.</p><p>RAWeb offers different ways to configure access to RemoteApps and desktops for users and groups based on how the resources have been provided to RAWeb. There are four different locations where resources can be stored for RAWeb:</p><ul><li><code>App_Data\\managed_resources</code> (managed resources) - RDP files that have been provided to RAWeb via the RemoteApps and desktops manager.</li><li>Registry (managed resources) - RemoteApps and desktops on the RAWeb host that have been configured via the RemoteApps and desktops manager.</li><li><code>App_Data\\multiuser-resources</code> (multiuser resources) - RDP files that have been placed in subfolders to configure folder-based permissions.</li><li><code>App_Data\\resources</code> (resources) - RDP files that have been placed directly in the resources folder.</li></ul><h2 id="managed-resources">Managed resources</h2><p>If you do not configure any user or group restrictions for a managed resource, it will be visible to all Remote Desktop users or Administrators on the server.</p>`,5),t[2]||=b(`ol`,null,[b(`li`,null,[w(`Go to the `),b(`strong`,null,`Settings`),w(` page and click the `),b(`strong`,null,`Resources`),w(` tab.`)]),b(`li`,null,`Click the RemoteApp for which you want to configure user or group restrictions.`),b(`li`,null,[w(`In the `),b(`strong`,null,`Advanced`),w(` group, click the `),b(`strong`,null,`Manage user assignment`),w(` button.`),b(`br`),b(`img`,{width:`500`,alt:``,src:Ta,height:`650`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`Add user or group`),w(` to open the `),b(`strong`,null,`Select Users or Groups`),w(` dialog.`)]),b(`li`,null,[w(`Enter the name of the user or group you want to add. Click `),b(`strong`,null,`Check Names`),w(` to verify the name. Click `),b(`strong`,null,`OK`),w(` to add the user or group.`)]),b(`li`,null,[w(`If you want to explicitly deny access to a user or group, click the shield icon next to the user or group name.`),b(`br`),b(`img`,{width:`460`,alt:``,src:Ea,height:`597`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to confirm the specified user and group restrictions.`)]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the RemoteApp details.`)])],-1),t[3]||=f(`<h2 id="multiuser-resources">Resources in <code>App_Data\\multiuser-resources</code></h2><p>Inside the RAWeb folder, you will find a folder called <strong>App_Data\\multiuser-resources</strong>. If it does not exist, create it. This folder is used to store resources that are published to specific users or groups based on folder structure.</p><p>It contains the folders:</p><ul><li><p><strong>/user</strong> - Create folders in here for each user you wish to target (folder name = username). Drop rdp/image files into a user folder to publish them to the user.</p></li><li><p><strong>/group</strong> - Create folders in here for each group you wish to target (folder name = group name). Drop rdp/image files into a group folder to publish them to all users in the group.</p></li></ul>`,4),E(g($),{title:`Note`},{default:N(()=>[...t[0]||=[w(` Subfolders within user and group folders are supported. For clients that show folders, each subfolder will appear as a distinct section in the list of apps. `,-1)]]),_:1}),t[4]||=f(`<h2 id="resource-folder-permissions">Resources in <code>App_Data\\resources</code></h2><p>RAWeb uses standard Windows security descriptors when determining user access to files in the <strong>App_Data\\resources</strong> folder. Configure security permissions via the security tab in the folder or files properties. The following subsections describe how to configure security permissions for the <strong>App_Data\\resources</strong> folder and its contents.</p><p><strong>Section summary:</strong></p><ul><li>RAWeb users (or groups) should\xA0<em>only</em> have\xA0<strong>List folder contents</strong>\xA0permissions on the\xA0<strong>App_Data\\resources</strong>\xA0directory (disable inheritance).</li><li>Any user or group requiring access to a RemoteApp or desktop must have\xA0<strong>Read</strong>\xA0permission for the RDP file for the app or desktop. <ul><li>For icons to be visible, the user or group must also have <strong>Read</strong> permission for the icon(s) associated with the RDP file.</li></ul></li></ul><h3>Configure directory security permissions</h3><p>By default, the <strong>App_Data\\resources</strong> folder can be read by any user in the <strong>Users</strong> group. We need to change the permissions.</p>`,6),t[5]||=b(`ol`,null,[b(`li`,null,[w(`Open `),b(`strong`,null,`File Explorer`),w(` and navigate to the RAWeb directory. The default installation directory is `),b(`code`,null,`C:\\Program Files\\RAWeb\\Default Web Site\\RAWeb\\<version>`),w(`.`)]),b(`li`,null,[w(`Navigate to `),b(`code`,null,`App_Data`),w(`.`)]),b(`li`,null,[w(`Right click the `),b(`code`,null,`resources`),w(` folder and choose `),b(`strong`,null,`Properties`),w(` to open the properties window.`)]),b(`li`,null,[w(`Switch to the `),b(`strong`,null,`Security`),w(` tab and click `),b(`strong`,null,`Advanced`),w(` to open the `),b(`strong`,null,`Advanced Security Settings`),w(` dialog.`),b(`br`),b(`img`,{width:`400`,src:Da,height:`539`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the list of `),b(`strong`,null,`Permissions entries`),w(`, select `),b(`strong`,null,`Users`),w(`. Then, click `),b(`strong`,null,`Edit`),w(`. A `),b(`strong`,null,`Permission Entry`),w(` dialog will open.`),b(`br`),b(`img`,{width:`768`,src:Oa,height:`531`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Permission Entry`),w(` dialog, click `),b(`strong`,null,`Show advanced permissions`),w(`. Then, in the `),b(`strong`,null,`Advanced permissions`),w(` section, uncheck all permissions except `),b(`em`,null,`Traverse folder`),w(` and `),b(`em`,null,`List folder`),w(`. Click `),b(`strong`,null,`OK`),w(` to close the dialog.`),b(`br`),b(`img`,{width:`918`,src:ka,height:`607`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Advanced Security Settings`),w(` dialog, click `),b(`strong`,null,`OK`),w(` to apply the changes and close the dialog.`)])],-1),t[6]||=b(`h3`,null,`Grant access to resources to specific users or groups`,-1),t[7]||=b(`p`,null,[w(`Use the following steps to grant access to a single resource for a user or group. These steps need to be repeated for each RDP file or icon/wallpaper file. Changes to security permissions affect access to resources from the web app and all workspace clients (e.g., Windows App). If you only need to grant access to a collection of resources to a single user or group, consider using `),b(`a`,{href:`docs/publish-resources/resource-folder-permissions/#folder-based-permissions`},`multiuser-resources for folder-based permissions`),w(`.`)],-1),t[8]||=b(`ol`,null,[b(`li`,null,[w(`Navigate to the `),b(`code`,null,`resources`),w(` folder. In a standard installation, the path is `),b(`code`,null,`C:\\Program Files\\RAWeb\\<IIS Web Site Name>\\<Web Site Path>\\<version>\\App_Data\\resources`),w(`.`)]),b(`li`,null,[w(`Right click a resource and choose `),b(`strong`,null,`Properties`),w(` to open the properties window.`)]),b(`li`,null,[w(`Switch to the `),b(`strong`,null,`Security`),w(` tab and click `),b(`strong`,null,`Edit`),w(` to open the `),b(`strong`,null,`Permissions`),w(` dialog.`),b(`br`),b(`img`,{width:`400`,src:Aa,height:`512`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`Add`),w(` to open the `),b(`strong`,null,`Select Users or Groups`),w(` dialog.`),b(`br`),b(`img`,{width:`360`,src:ja,height:`454`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Select Users or Groups`),w(` dialog, specify the users or groups you want to add. When you are ready, click `),b(`strong`,null,`OK`),w(`.`),b(`br`),b(`img`,{width:`458`,src:Ma,height:`257`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Permissions`),w(` dialog, confirm that only `),b(`em`,null,`Read`),w(` or `),b(`em`,null,`Read`),w(` and `),b(`em`,null,`Read and execute`),w(` are allowed. Click `),b(`strong`,null,`OK`),w(` to apply changes and close the dialog.`),b(`br`),b(`img`,{width:`360`,src:Na,height:`454`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Properties`),w(` window, click `),b(`strong`,null,`OK`),w(`.`)])],-1)]))}},za=e({default:()=>Ha,title:()=>Va}),Ba={class:`markdown-body`},Va=`Reverse proxy via Nginx`,Ha={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Reverse proxy via Nginx`}}),(e,t)=>(z(),v(`div`,Ba,[...t[0]||=[b(`p`,null,`Nginx reverse proxy does not support proxying NTLM authentication by default. If you place RAWeb behind nginx, you will only be able to use the web interface.`,-1),b(`p`,null,[w(`Some recommendations on the internet suggest using `),b(`code`,null,`upstream`),w(` with `),b(`code`,null,`keepalive`),w(`. This is `),b(`em`,null,[b(`strong`,null,`extremely dangerous`)]),w(` because keepalive connections are shared between all connections, which means that one user’s NTLM authentication will apply to other users as well.`)],-1),b(`p`,null,[w(`You may be able to enable NTLM authentication with nginx via nginx plus or by using `),b(`a`,{href:`https://github.com/gabihodoroaga/nginx-ntlm-module`,target:`_blank`,rel:`noopener noreferrer`},`nginx-ntlm-module`),w(`.`)],-1)]]))}},Ua=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/sign-in-hybrid.dark-LEZ7iiqG.png`,Wa=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/sign-in-hybrid-BF61B-8t.png`,Ga=e({default:()=>Xa,title:()=>Ya}),Ka=Ua,qa=Wa,Ja={class:`markdown-body`},Ya=`Authentication modes`,Xa={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Authentication modes`}}),(e,t)=>(z(),v(`div`,Ja,[...t[0]||=[f(`<p>RAWeb offers several authentication modes to control access to the application. This document describes the available modes and how to configure them.</p><h2>Modes</h2><h3>System authentication mode (recommended) (default)</h3><p>This mode requires users to sign in with a username and password before accessing RAWeb. User credentials are managed by Windows; any user with a valid Windows account on the server hosting RAWeb or the same domain as the server can sign in.</p><p>When this mode is enabled, anonymous authentication is never allowed.</p><h3>Anonymous mode</h3><p>In this mode, RAWeb does not perform any authentication, allowing anyone to access the application without signing in. It is not possible to sign in with credentials.</p><p>When this mode is enabled:</p><ul><li>The login page will automatically sign in as the anonymous user.</li><li>The web app will hide the option to sign out or change credentials.</li><li>The webfeed/workspace feature will work without authentication. A trusted certificate is still required.</li></ul><h3>Hybrid mode</h3><p>In hybrid mode, RAWeb allows both anonymous access and credential-based sign-in. Users can choose to sign in with their credentials or continue as an anonymous user.</p><p>When this mode is enabled, anonymous authentication is only allowed for the web interface; you must use credentials when accessing the RAWeb workspace/webfeed.</p><p>When this mode is enabled:</p><ul><li>The login page will show a <strong>Skip</strong> button, which signs in as the anonymous user.</li><li>Users can still sign in with their Windows credentials.</li><li>The webfeed/workspace feature still requires authentication with Windows credentials.</li><li>Users who click <strong>Skip</strong> can only access the resources that are available to the anonymous user. See <a href="docs/security/authentication/#anonymous-user">The anonymous user</a>.</li></ul><p><em>Note the skip button next to the continue button:</em></p>`,15),b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:Ka}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:qa}),b(`img`,{width:`400`,src:Wa,alt:`A screenshot of the RAWeb sign in page when anonymous authentication is allowed`,border:`1`,height:`320`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),f(`<h2 id="anonymous-user">The anonymous user</h2><p>In anonymous mode and hybrid mode, RAWeb treats users who do not provide credentials as the anonymous user. The anonymous user is not a Windows account. RAWeb defines it with these details:</p><table><thead><tr><th>Property</th><th>Value</th></tr></thead><tbody><tr><td>Domain</td><td><code>RAWEB</code></td></tr><tr><td>Username</td><td><code>anonymous</code></td></tr><tr><td>Security identifier (SID)</td><td><code>S-1-4-447-1</code></td></tr></tbody></table><p>RAWeb treats the anonymous user as a member of these groups:</p><table><thead><tr><th>Group</th><th>SID</th></tr></thead><tbody><tr><td>Everyone</td><td><code>S-1-1-0</code></td></tr><tr><td>Users</td><td><code>S-1-5-32-545</code></td></tr></tbody></table><p>The anonymous user is not a member of <strong>Authenticated Users</strong> (<code>S-1-5-11</code>) because it never signs in. Resources that you allow only for <strong>Authenticated Users</strong> are not available to the anonymous user.</p><p>The anonymous user can access:</p><ul><li><strong>Files in <code>App_Data/resources</code></strong> when the <strong>Everyone</strong> or <strong>Users</strong> group can read them. By default, RAWeb allows the <strong>Users</strong> group to read this folder.</li><li><strong>Resources in <code>App_Data/multiuser-resources</code></strong> in the <code>user/anonymous</code> folder, the <code>group/Everyone</code>, or the <code>group/Users</code> folder. These group folders can also be named with the group’s SID.</li><li><strong>Managed resources</strong> that do not have a security descriptor or whose security descriptor allows <strong>Everyone</strong> or <strong>Users</strong>.</li><li><strong>Registry resources</strong> that do not have a security descriptor or whose security descriptor allows <strong>Everyone</strong> or <strong>Users</strong>.</li><li><strong>Files in <code>App_Data/inject/filestore</code></strong> that the <strong>Everyone</strong> or <strong>Users</strong> group can read. By default, RAWeb allows the <strong>Users</strong> group to read this folder. Files in the <code>public</code> folder are always available to everyone, including users who have not signed in.</li></ul><p>To make a resource unavailable to the anonymous user, remove access for <strong>Everyone</strong> and <strong>Users</strong> and allow only the specific users or groups that need it. If you want to allow access to the resource for all users who sign in, you can allow access for <strong>Authenticated Users</strong> instead of <strong>Users</strong>.</p><h2>Configuration</h2>`,10),b(`ol`,null,[b(`li`,null,[w(`Once RAWeb is installed, open `),b(`strong`,null,`IIS Manager`),w(` and expand the tree in the `),b(`strong`,null,`Connections pane`),w(` on the left side until you can see the `),b(`strong`,null,`RAWeb`),w(` application. The default name is `),b(`strong`,null,`RAWeb`),w(`, but it may have a different name if you performed a manual installation to a different folder. Click on the `),b(`strong`,null,`RAWeb`),w(` application.`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Features View`),w(`, double click `),b(`strong`,null,`Application Settings`),w(),b(`br`),b(`img`,{width:`860`,src:Ut,height:`471`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Actions pane`),w(`, click `),b(`strong`,null,`Add`),w(` to open the `),b(`strong`,null,`Add Application Setting`),w(` dialog. `),b(`br`),b(`img`,{width:`860`,src:Wt,height:`471`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Specify the properties. For `),b(`strong`,null,`Name`),w(`, use `),b(`code`,null,`App.Auth.Anonymous`),w(`. For `),b(`strong`,null,`Value`),w(`, specify the value that corresponds to the desired authentication mode: `),b(`ul`,null,[b(`li`,null,[w(`System authentication mode: `),b(`code`,null,`never`)]),b(`li`,null,[w(`Anonymous mode: `),b(`code`,null,`always`)]),b(`li`,null,[w(`Hybrid mode: `),b(`code`,null,`allow`)])])]),b(`li`,null,[w(`When you are finished, click `),b(`strong`,null,`OK`),w(`.`)])],-1)]]))}},Za=e({default:()=>to,nav_title:()=>eo,title:()=>$a}),Qa={class:`markdown-body`},$a=`Trusting the RAWeb server (Fix security error 5003)`,eo=`Trust (security error 5003)`,to={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Trusting the RAWeb server (Fix security error 5003)`,nav_title:`Trust (security error 5003)`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`CodeBlock`);return z(),v(`div`,Qa,[t[1]||=b(`p`,null,`As part of the RAWeb installation, it checks whether an SSL certificate is installed on the server and bound to the HTTPS binding in IIS. If it does not find a certificate, the installer will ask to install and bind a self-signed SSL certificate. If you did not accept that option, re-install RAWeb before continuing with this guide.`,-1),t[2]||=b(`p`,null,`The following features require RAWeb to operate over HTTPS with a valid SSL certificate:`,-1),t[3]||=b(`ul`,null,[b(`li`,null,`RemoteApp and Desktop Connections (RADC) on Windows`),b(`li`,null,`Workspaces in Windows App (formerly Microsoft Remote Desktop) on macOS, Android, iOS, and iPadOS`)],-1),t[4]||=b(`p`,null,[w(`This guide shows you how to configure the RAWeb server and the client devices to operate over HTTPS with an SSL certificate. A limitation of using a self-signed certificate is that it must be installed on each client computer before it will be able to connect. If you wish to avoid this limitation, you must choose `),b(`a`,{href:`docs/security/error-5003/#option-2`},`Option 2. Use a certificate from a trusted certificate authority`),w(`.`)],-1),E(n,{severity:`attention`},{default:N(()=>[...t[0]||=[b(`p`,null,[w(`If you are seeing a ERR_SSL_KEY_USAGE_INCOMPATIBLE error in your web browser, you may need to generate a new certificate with correct key usage (see `),b(`a`,{href:`https://github.com/kimmknight/raweb/issues/35`,target:`_blank`,rel:`noopener noreferrer`},`#35`),w(`). You may also see this error if a different IIS web site has an HTTPS binding that captures all “All Unassigned” IP addresses (see `),b(`a`,{href:`https://github.com/kimmknight/raweb/issues/276#issuecomment-5008242513`,target:`_blank`,rel:`noopener noreferrer`},`#276 (comment)`),w(`).`)],-1)]]),_:1}),t[5]||=b(`h2`,null,`Option 1: Manually trust the self-signed certificate generated by the RAWeb installer`,-1),t[6]||=b(`p`,null,`Open PowerShell. Then, run the following script. It will prompt you for the full URL of your RAWeb installation. It will retrieve the SSL certificate from that URL and add it to the Trusted Root Certification Authorities certificate store for the current user.`,-1),t[7]||=b(`p`,null,`After trusting the certificate on a device, some web browsers may still display a security error. In that case, you may need to restart the web browser or the device.`,-1),E(r,{class:`language-powershell`,code:`$rawebUrl = Read-Host "Enter the full URL (include the protocol) to your installation of RAWeb:"

# bypass SSL/TLS certificate validation for the current session
[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }

try {
    $webRequest = [Net.WebRequest]::Create($rawebUrl)
    $webRequest.GetResponse() | Out-Null # we do not need the response, just the connection
    $cert = $webRequest.ServicePoint.Certificate

    if ($cert) {
        # get the current user's certificate store
        $store = New-Object System.Security.Cryptography.X509Certificates.X509Store("Root", [System.Security.Cryptography.X509Certificates.StoreLocation]::CurrentUser)

        try {
            $store.Open([System.Security.Cryptography.X509Certificates.OpenFlags]::ReadWrite)

            # Check if the certificate is already in the store (optional but good practice)
            $existingCert = $store.Certificates | Where-Object { $_.Thumbprint -eq $cert.Thumbprint }
            if ($existingCert) {
                Write-Host "Certificate is already in the Trusted Root Certification Authorities store for the current user."
            } else {
                $store.Add($cert)
                Write-Host "Certificate successfully installed to the Trusted Root Certification Authorities store for the current user."
            }
        }
        finally {
            $store.Close()
        }

    } else {
        Write-Error "Could not retrieve the certificate from the specified URL."
    }

} catch {
    Write-Error "An error occurred while trying to access the URL or process the certificate: $($_.Exception.Message)"
}
`}),t[8]||=b(`p`,null,`If you need the .cer file for other devices, run the following script. It will prompt you to save the certificate file.`,-1),E(r,{class:`language-powershell`,code:`Add-Type -AssemblyName System.Windows.Forms

# get the RAWeb URL first
$rawebUrl = Read-Host "Enter the full URL (include the protocol) to your installation of RAWeb:"

# bypass SSL/TLS certificate validation for the current session
[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }

try {
    $webRequest = [Net.WebRequest]::Create($rawebUrl)
    $webRequest.GetResponse() | Out-Null # We only need to establish the connection
    $cert = $webRequest.ServicePoint.Certificate

    if ($cert) {
        # create and configure a SaveFileDialog object
        $SaveFileDialog = New-Object System.Windows.Forms.SaveFileDialog
        $SaveFileDialog.InitialDirectory = [Environment]::GetFolderPath("Desktop") # Set initial directory (e.g., Desktop)
        $SaveFileDialog.Filter = "Certificate files (*.cer)|*.cer|All files (*.*)|*.*" # Set file filter
        $SaveFileDialog.FilterIndex = 1 # Set the default selected filter
        $SaveFileDialog.FileName = "raweb.cer" # Set a default file name
        $SaveFileDialog.Title = "Save RAWeb Certificate" # Set the dialog title
        $DialogResult = $SaveFileDialog.ShowDialog()

        # check if the user clicked OK
        if ($DialogResult -eq [System.Windows.Forms.DialogResult]::OK) {
            # get the selected file path
            $SavePath = $SaveFileDialog.FileName

            # export the certificate to bytes and save it to the path from the dialog
            $bytes = $cert.Export([Security.Cryptography.X509Certificates.X509ContentType]::Cert)
            set-content -value $bytes -encoding byte -path $SavePath

            Write-Host "Certificate successfully downloaded and saved to: $SavePath"

        } else {
            Write-Host "Certificate download canceled by user."
        }

        # clean up
        $SaveFileDialog.Dispose()

    } else {
        Write-Error "Could not retrieve the certificate from the specified URL."
    }

} catch {
    Write-Error "An error occurred while trying to access the URL or process the certificate: $($_.Exception.Message)"
}
`}),t[9]||=f(`<h2 id="option-2">Option 2: Use a certificate from a trusted certificate authority</h2><p>If you have a domain (e.g., example.com) or subdomain, you can obtain an SSL certificate from a trusted certificate authority. You can configure IIS to use the SSL certificate when accessing RAWeb via your domain or subdomain.</p><ol><li>Obtain a certificate in <code>.pfx</code> format from a trusted certificate authority for a domain you own. If you do not have one, you can obtain one for free from <a href="https://letsencrypt.org/getting-started/" target="_blank" rel="noopener noreferrer">Lets Encrypt</a>.</li><li>Open Internet Information Services (IIS) Manager.</li><li>Click the server’s name in the <strong>Connections</strong> pane.</li><li>In the <strong>Features View</strong>, double click <strong>Server Certificates</strong>.</li><li>In the <strong>Actions</strong> pane, click <strong>Import…</strong>.</li><li>Add the certificate file. If it has a password, specify it. Click <strong>OK</strong>.</li><li>In the <strong>Connections</strong> pane, navigate to <strong>Default Web Site</strong>.</li><li>In the <strong>Actions</strong> pane, click <strong>Bindings…</strong>.</li><li>In the <strong>Site Bindings</strong> dialog, click <strong>Add</strong>.</li><li>In the <strong>Add Site Binding</strong> dialog, set <strong>Type</strong> to <em>https</em> and <strong>SSL certificate</strong> to the certificate you imported. Click <strong>OK</strong>.</li><li>Configure your network to expose port 443 from the server or PC that hosts RAWeb.</li><li>In your domain’s DNS settings, configure an A record to point to the public IP address of the server or PC that hosts your installation of RAWeb.</li></ol>`,3)])}}},no=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/system-properties-remote-desktop-DSmpTdw0.webp`,ro=e({default:()=>so,nav_title:()=>oo,title:()=>ao}),io={class:`markdown-body`},ao=`Allow remote connections (Fix security error 5017)`,oo=`Allow remote connections`,so={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Allow remote connections (Fix security error 5017)`,nav_title:`Allow remote connections`}}),(e,t)=>(z(),v(`div`,io,[...t[0]||=[b(`p`,null,`In order to connect to RemoteApps for the host server or the built-in desktop for the host server, you need to enable Remote Desktop via Windows settings on the host server. If Remote Desktop is not enabled, you will see security error 5017 when adding or managing host system RemoteApps or desktops in RAWeb.`,-1),b(`p`,null,`To enable Remote Desktop on the host server, follow these steps:`,-1),b(`ol`,null,[b(`li`,null,`Press the Windows key + R to open the Run dialog.`),b(`li`,null,[w(`Type `),b(`code`,null,`SystemPropertiesRemote.exe`),w(` and press Enter to open the System Properties window.`)]),b(`li`,null,[w(`In the System Properties window, go to the `),b(`strong`,null,`Remote`),w(` tab.`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Remote Desktop`),w(` section, select the option that says `),b(`strong`,null,`Allow remote connections to this computer`),w(`. `),b(`br`),b(`img`,{src:no,alt:``,width:`400`,height:`463`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`OK`),w(` to save the changes.`)])],-1)]]))}},co=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/hide-drives-CxaesJkO.webp`,lo=e({default:()=>po,title:()=>fo}),uo={class:`markdown-body`},fo=`Hide terminal server drives`,po={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Hide terminal server drives`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,uo,[t[11]||=b(`p`,null,[w(`When a user connects to a RemoteApp or desktop session, File Explorer and the `),b(`a`,{href:`https://learn.microsoft.com/en-us/windows/win32/shell/common-file-dialog`,target:`_blank`,rel:`noopener noreferrer`},`Windows Common Item Dialog`),w(` may show the terminal server’s local drives (e.g., `),b(`code`,null,`C:\\`),w(`, `),b(`code`,null,`D:\\`),w(`) in addition to the user’s own local PC drives. This can be confusing for end-users and poses a moderate security risk by exposing the server’s file system structure.`)],-1),b(`p`,null,[t[1]||=w(`To provide a secure and seamless user experience, administrators should configure the terminal server to hide its local drives from users and configure RAWeb to generate RDP files that allow users to access only their own local PC drives. This can be achieved by combining the `,-1),E(n,{to:`/docs/policies/inject-rdp-properties`},{default:N(()=>[...t[0]||=[w(`Additional RemoteApp properties`,-1)]]),_:1}),t[2]||=w(` policy with the appropriate policies on the terminal server.`,-1)]),t[12]||=b(`h2`,null,`Hiding the drives via Group Policy`,-1),t[13]||=b(`p`,null,[w(`To prevent users from accessing the terminal server’s local drives when using the `),b(`a`,{href:`https://learn.microsoft.com/en-us/windows/win32/shell/common-file-dialog`,target:`_blank`,rel:`noopener noreferrer`},`Windows Common Item Dialog`),w(` dialog, administrators should use the following steps to configure the terminal server:`)],-1),E(r,{severity:`caution`,title:`Security note`},{default:N(()=>[...t[3]||=[w(` These policy combinations will not prevent users from accessing the server's drives via command line or other applications. The terminal server's drives will only be hidden in File Explorer and the Windows Common Item Dialog. `,-1)]]),_:1}),t[14]||=f(`<ol><li>Open the Local Group Policy Editor (<code>gpedit.msc</code>).</li><li>Navigate to <code>User Configuration » Administrative Templates » Windows Components » File Explorer</code>.</li><li>Configure the <strong>Hide these specified drives in My Computer</strong> policy: <ol><li>Double click <strong>Hide these specified drives in My Computer</strong> to open the policy edit dialog.</li><li>Set the policy to <strong>Enabled</strong>.</li><li>In the <strong>Options</strong> section, set <strong>Pick one of the following combinations</strong> to <strong>Restrict all drives</strong>.</li><li>Click <strong>OK</strong>.</li></ol></li><li>Configure the <strong>Prevent access to drives from My Computer</strong> policy: <ol><li>Double click <strong>Prevent access to drives from My Computer</strong> to open the policy edit dialog.</li><li>Set the policy to <strong>Enabled</strong>.</li><li>In the <strong>Options</strong> section, set <strong>Pick one of the following combinations</strong> to <strong>Restrict all drives</strong>.</li><li>Click <strong>OK</strong>.</li></ol></li></ol>`,1),t[15]||=b(`img`,{src:co,alt:`Windows Group Policy Editor showing File Explorer policies with a yellow title bar`,class:`screenshot`,width:`800`,height:`686`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[16]||=b(`h2`,null,`Redirecting local user drives`,-1),t[17]||=b(`p`,null,`For users to still be able to save and open files seamlessly, their local PC drives must be mapped to the remote session.`,-1),b(`p`,null,[t[5]||=w(`On new installations, RAWeb automatically configures the `,-1),E(n,{to:`/docs/policies/inject-rdp-properties`},{default:N(()=>[...t[4]||=[w(`additional RemoteApp properties`,-1)]]),_:1}),t[6]||=w(` policy to inject the `,-1),t[7]||=b(`code`,null,`drivestoredirect:s:*`,-1),t[8]||=w(` property. Combined with the Group Policies above, users will only see their own local PC drives (e.g., `,-1),t[9]||=b(`code`,null,`C on LOCAL-PC`,-1),t[10]||=w(`) and will not be able to browse or modify the server’s file system from File Explorer.`,-1)]),t[18]||=b(`p`,null,`No additional configuration in RAWeb is required unless the default properties were manually overridden.`,-1)])}}},mo=e({default:()=>vo,nav_title:()=>_o,title:()=>go}),ho={class:`markdown-body`},go=`Enable multi-factor authentication (MFA) for the web app`,_o=`Multi-factor authentication (MFA)`,vo={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Enable multi-factor authentication (MFA) for the web app`,nav_title:`Multi-factor authentication (MFA)`}}),(e,t)=>{let n=Q(`RouterLink`);return z(),v(`div`,ho,[t[5]||=b(`p`,null,`RAWeb supports multi-factor authentication for the web app via external MFA providers. Visit the following policy documentation pages for instructions on configuring MFA with supported providers:`,-1),b(`ul`,null,[b(`li`,null,[E(n,{to:`/docs/policies/logintc-mfa`},{default:N(()=>[...t[0]||=[w(`LoginTC`,-1)]]),_:1})]),b(`li`,null,[E(n,{to:`/docs/policies/duo-mfa`},{default:N(()=>[...t[1]||=[w(`Duo Universal Prompt`,-1)]]),_:1})])]),b(`p`,null,[t[3]||=w(`Windows RemoteApp and Desktop Connections and the Windows App provide no known mechanism for supporting MFA. Therefore, enabling MFA for the web app will not affect authentication for these clients. If you need to require MFA for all clients, consider disabling access to workspace clients with the `,-1),E(n,{to:`/docs/policies/block-workspace-auth`},{default:N(()=>[...t[2]||=[w(`Block workspace client authentication`,-1)]]),_:1}),t[4]||=w(` policy.`,-1)])])}}},yo=e({default:()=>Co,nav_title:()=>So,title:()=>xo}),bo={class:`markdown-body`},xo=`Protect the sign-in page from password guessing`,So=`Password guessing protection`,Co={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Protect the sign-in page from password guessing`,nav_title:`Password guessing protection`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,bo,[t[18]||=b(`p`,null,`RAWeb does not limit the number of sign-in attempts. If RAWeb can be reached from the internet, anyone can use its sign-in page to guess passwords for your users’ accounts. We recommend placing a reverse proxy, a web application firewall, or a service such as Cloudflare in front of RAWeb and using it to limit sign-in attempts.`,-1),E(r,{severity:`caution`,title:`Workspace clients require NTLM`},{default:N(()=>[b(`p`,null,[t[1]||=w(`RemoteApp and Desktop Connections and Windows App use NTLM (Windows authentication) to sign in to RAWeb. Many reverse proxies and similar services do not support NTLM, and some break it in ways that are dangerous. Before you put a tool in front of RAWeb, make sure that it supports NTLM. See `,-1),E(n,{to:`/docs/reverse-proxy/nginx/`},{default:N(()=>[...t[0]||=[w(`Reverse proxy via Nginx`,-1)]]),_:1}),t[2]||=w(` for an example of how a misconfigured proxy can apply one user’s authentication to other users.`,-1)])]),_:1}),t[19]||=f(`<p>Jump to a section:</p><ul><li><a href="docs/security/password-guessing/#windows">Protection that Windows provides</a></li><li><a href="docs/security/password-guessing/#rate-limit">Limit sign-in attempts with another tool</a></li><li><a href="docs/security/password-guessing/#ntlm">Make sure the tool supports NTLM</a></li><li><a href="docs/security/password-guessing/#other-options">Other options</a></li></ul><h2 id="windows">Protection that Windows provides</h2><p>RAWeb checks every username and password with Windows, so account lockout policies configured in Windows or Active Directory apply to sign-in attempts in RAWeb. An account lockout policy locks an account after a number of incorrect passwords.</p><p>Account lockout policies do not fully protect against password guessing:</p><ul><li>Someone can try one common password for many different accounts without locking any of them.</li><li>Someone who knows a username can lock that user out on purpose.</li></ul><p>Limiting the number of sign-in attempts from each network address helps with both problems.</p><h2 id="rate-limit">Limit sign-in attempts with another tool</h2><p>If RAWeb is installed in a folder of the web site (for example, <code>/RAWeb</code>), add that folder to the start of each path in this section.</p><h3>Web app sign-in endpoints</h3><p>Configure the tool to limit the number of <strong>failed</strong> requests that each network address can send to the following endpoints. When RAWeb rejects a username or password on these endpoints, it responds with status code <code>400 Bad Request</code>. Successful requests respond with <code>200 OK</code>.</p><table><thead><tr><th>Endpoint</th><th>Used for</th></tr></thead><tbody><tr><td><code>POST /api/auth/authenticate</code></td><td>Signing in to the web app</td></tr><tr><td><code>POST /api/auth/authenticate/sudo</code></td><td>Confirming a password before a privileged administrative action</td></tr><tr><td><code>POST /api/auth/change-password</code></td><td>Changing a password</td></tr></tbody></table><p>Counting only failed requests is important when many users share one public network address, such as an office network. If the tool counts every request, users who type their password correctly can be blocked when many of them sign in at the same time.</p><p>The <code>400 Bad Request</code> status code is also used for a few failures where the password was correct. For example, a new password that does not meet the password policy, or a non-administrator who tries to confirm a password for an administrative action. Leave enough room in the limit for users who make these mistakes.</p><p>If the tool cannot filter by response status code, limit all requests to these endpoints instead, and choose a limit that is high enough for the number of users who share each network address.</p><h3>Workspace sign-in endpoints</h3><p>Workspace clients sign in with NTLM on the following endpoints. A tool cannot tell failed NTLM sign-ins apart from successful ones by status code because every NTLM sign-in includes <code>401 Unauthorized</code> responses while the client and server exchange messages. Limit all requests to these endpoints instead.</p><table><thead><tr><th>Endpoint</th><th>Used for</th></tr></thead><tbody><tr><td><code>GET /api/auth/authenticate-workspace</code></td><td>Signing in from a workspace client</td></tr><tr><td><code>GET /auth/loginfeed.aspx</code></td><td>Signing in from a workspace client (RD Web Access-compatible path)</td></tr></tbody></table><p>Each sign-in from a workspace client involves sending several requests. Workspace clients also sign in again whenever they refresh their list of RemoteApps and desktops, and many clients that share one network address may refresh at the same time (for example, when users sign in to their computers in the morning). Choose a limit that is high enough for these refreshes. If the tool blocks one of the requests in the middle of a sign-in, the workspace client fails to sign in and tries again during its next refresh.</p><p>Windows account lockout policies are the main protection for these endpoints. See <a href="docs/security/password-guessing/#windows">Protection that Windows provides</a>.</p>`,20),E(r,{title:`What users see`},{default:N(()=>[...t[3]||=[b(`p`,null,`When the tool blocks a sign-in request, RAWeb’s sign-in page cannot read the tool’s response, so it shows its usual message for an incorrect username or password. Let your users know that they may see this message after several failed attempts, even when they type their password correctly.`,-1)]]),_:1}),t[20]||=b(`h2`,{id:`ntlm`},`Make sure the tool supports NTLM`,-1),t[21]||=b(`p`,null,`NTLM authenticates a connection instead of each individual request. After a workspace client signs in, it keeps using the same connection. For NTLM to work through a reverse proxy, the proxy must keep each client’s connection paired with its own connection to RAWeb.`,-1),t[22]||=b(`p`,null,`Some tools handle NTLM incorrectly:`,-1),b(`ul`,null,[t[7]||=b(`li`,null,`Tools that do not support NTLM cause workspace clients to fail to sign in, even with the correct password.`,-1),b(`li`,null,[t[5]||=w(`Tools that share connections to RAWeb between different clients can let one user’s authentication apply to other users. This is a serious security problem. See `,-1),E(n,{to:`/docs/reverse-proxy/nginx/`},{default:N(()=>[...t[4]||=[w(`Reverse proxy via Nginx`,-1)]]),_:1}),t[6]||=w(`.`,-1)])]),t[23]||=b(`p`,null,`Check your tool’s documentation for NTLM or Windows authentication support. After you put the tool in front of RAWeb, test it:`,-1),b(`ol`,null,[b(`li`,null,[t[9]||=w(`On a Windows device, add RAWeb as a workspace in RemoteApp and Desktop Connections. See `,-1),E(n,{to:`/docs/workspaces/`},{default:N(()=>[...t[8]||=[w(`Access RAWeb resources as a workspace`,-1)]]),_:1}),t[10]||=w(`.`,-1)]),t[11]||=b(`li`,null,`Confirm that the workspace signs in and lists your RemoteApps and desktops.`,-1),t[12]||=b(`li`,null,`On a second device, sign in as a different user. Confirm that the second user sees only their own RemoteApps and desktops.`,-1)]),t[24]||=b(`h2`,{id:`other-options`},`Other options`,-1),b(`p`,null,[t[14]||=w(`If you do not use workspace clients, enable the `,-1),E(n,{to:`/docs/policies/block-workspace-auth/`},{default:N(()=>[...t[13]||=[w(`Block workspace client authentication`,-1)]]),_:1}),t[15]||=w(` policy. With the policy enabled, workspace clients cannot sign in, so a tool that does not support NTLM no longer breaks a feature that your users need.`,-1)]),t[25]||=b(`p`,null,`If you only need RAWeb on your internal network, do not expose it to the internet. Users outside the network can connect through a VPN instead.`,-1),b(`p`,null,[E(n,{to:`/docs/security/mfa/`},{default:N(()=>[...t[16]||=[w(`Multi-factor authentication`,-1)]]),_:1}),t[17]||=w(` does not limit password guessing, but it prevents a guessed password from being enough to sign in to the web app.`,-1)])])}}},wo=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/untrusted-warning-CW7C7_A7.webp`,To=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/trusted-warning-DosoCPng.webp`,Eo=e({default:()=>ko,title:()=>Oo}),Do={class:`markdown-body`},Oo=`RDP file signing`,ko={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`RDP file signing`}}),(e,t)=>{let n=Q(`RouterLink`);return z(),v(`div`,Do,[t[6]||=b(`p`,null,`RDP file signing lets RAWeb cryptographically sign the RDP files it serves so that Remote Desktop clients can detect whether someone tampered with an RDP file’s connection settings after RAWeb generated it.`,-1),t[7]||=b(`h2`,null,`What is RDP file signing?`,-1),t[8]||=b(`p`,null,`An RDP file is a plain text file of connection settings and can be easily modified by anyone who can access it. For example, an attacker could change the server address to redirect users to a malicious server or change the RemoteApp command line to launch a different program than intended.`,-1),t[9]||=b(`p`,null,`RDP file signing prevents this by adding a cryptographic signature to the file that the Remote Desktop client can verify before connecting. If any signed property was changed, or if the signature does not match the certificate used to create it, the client treats the file as tampered or untrustworthy.`,-1),t[10]||=b(`h2`,null,`Why sign RDP files?`,-1),t[11]||=b(`p`,null,[b(`strong`,null,`Security.`),w(` Without a signature, nothing stops an RDP file from being intercepted and modified between RAWeb and the client. Signing the security-relevant properties (server address, gateway settings, RemoteApp command line, drive and device redirection, and more) means a modified file will either fail signature verification or be rejected outright by the client.`)],-1),t[12]||=b(`p`,null,[b(`strong`,null,`Ease of use.`),w(` Recent Windows Remote Desktop clients warn users when they open an RDP file that is unsigned or signed with a certificate the local machine does not trust. Further, users will be unable to hide repeat warnings or save connection settings. When the RDP file is signed with a certificate the client trusts, the warning may be suppressed and users can connect without interruption.`)],-1),t[13]||=b(`p`,null,[b(`em`,null,`An unsigned or untrusted RDP file shows a warning before connecting:`),w(),b(`img`,{src:wo,width:`542`,alt:`mstsc.exe warning shown when opening an unsigned or untrusted RDP file`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`496`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[14]||=b(`p`,null,[b(`em`,null,`A file signed with a trusted certificate connects without a warning:`),w(),b(`img`,{src:To,width:`542`,alt:`mstsc.exe opening a signed RDP file with a trusted certificate, showing no warning`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`523`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[15]||=b(`h2`,null,`Letting RAWeb sign RDP files`,-1),b(`p`,null,[t[1]||=w(`RAWeb can sign every RDP file it serves, removing both the security gap and the client warning. This is controlled by the `,-1),E(n,{to:`/docs/policies/manage-rdp-signatures`},{default:N(()=>[...t[0]||=[w(`Manage RDP signatures`,-1)]]),_:1}),t[2]||=w(` policy, which also lists exactly which properties are signable.`,-1)]),t[16]||=f(`<h3>Certificate</h3><p>Signing requires a certificate with a private key in the server’s <strong>LocalMachine\\My</strong> certificate store. During installation, the RAWeb installer offers a <strong>Sign RDP files</strong> option that configures RAWeb to use the certificate already bound to the IIS web site’s HTTPS binding and grants the application pool identity access to its private key. This is the easiest option, since the certificate the client already trusts for HTTPS is reused for RDP file signing, and no separate certificate needs to be trusted by client machines.</p><p>Administrators who prefer a different certificate, for example, one issued specifically for code/document signing, can instead specify its thumbprint directly in the <strong>Manage RDP signatures</strong> policy. As with the web site’s certificate, this certificate must be installed in <strong>LocalMachine\\My</strong> with an accessible private key, and it must be trusted by client machines for signing to be effective.</p><h3>Signing modes</h3><p>RAWeb does not require every RDP file to already be unsigned. The <strong>Manage RDP signatures</strong> policy can be set to only sign RDP files that do not already carry a signature, leaving any pre-signed file untouched, or to strip every existing signature and re-sign every file with RAWeb’s own certificate, which is useful if resources are provided to RAWeb by other tools that sign their own RDP files.</p>`,5),b(`p`,null,[t[4]||=w(`See the `,-1),E(n,{to:`/docs/policies/manage-rdp-signatures`},{default:N(()=>[...t[3]||=[w(`Manage RDP signatures`,-1)]]),_:1}),t[5]||=w(` policy for the full list of modes, the properties covered by the signature, and troubleshooting steps if a certificate cannot be used for signing.`,-1)])])}}},Ao=e({default:()=>Po,nav_title:()=>No,title:()=>Mo}),jo={class:`markdown-body`},Mo=`Supported server environments`,No=`Server environments`,Po={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Supported server environments`,nav_title:`Server environments`}}),(e,t)=>(z(),v(`div`,jo,[t[1]||=f(`<h2>Supported host machines</h2><p>RAWeb can be hosted on any modern 64-bit Windows device. The primary requirement is the device must support Internet Information Services (IIS) 10 and .NET Framework 4.6.2 or newer. Windows Server 2016 and Windows 10 Version 1607 are the first versions to meet these requirements.</p><h2>Authentication scenarios</h2><p>RAWeb can authenticate with local or domain credentials.</p><h3>Local credentials</h3><p>Local credentials should work in all scenarios.</p><h3>Domain credentials</h3><p>For domain credentials, the machine with the RAWeb installation must have permission to enumerate groups and their members. RAWeb uses group membership to restrict access to resources hosted on RAWeb. If RAWeb cannot search group memberships, resources will not load and authentication may fail. This is most likely an issue with complex domain forests that contain one-way trusts.</p><h4>Application pool configuration</h4><p>If necessary, you may change the credentials used by the RAWeb application in IIS so that it uses an account with permission to list groups and view group memberships. See the instructions below:</p><details><summary>Instructions</summary><ol><li>Open <strong>Internet Information Services (IIS) Manager</strong>.</li><li>In the <strong>Connections</strong> pane, click on <strong>Application Pools</strong>.</li><li>In the list of application pools, right click on <strong>raweb</strong> and choose <strong>Advanced Settings</strong>.</li><li>In the <strong>Process Model</strong> group, click on <strong>Identity</strong>. Then, click the button with the ellipsis (<strong>…</strong>) to open the <strong>Application Pool Identity</strong> dialog.</li><li>Choose <strong>Custom Account</strong>, and then click <strong>Set</strong> to provide the credentials for the account.</li><li>Click <strong>OK</strong> on all three dialogs. The RAWeb application will now use the credentials you provided for its process.</li></ol></details><h4>User cache</h4>`,12),E(g($),{severity:`caution`,title:`Security consideration`},{default:N(()=>[...t[0]||=[w(` Group membership will not automatically update when the user cache is enabled. `,-1)]]),_:1}),t[2]||=f(`<p>If there are cases where the domain controller may be unavailable to RAWeb, you may also want to enable the user cache. The user cache stores details about a user every time they sign in, and RAWeb will fall back to the details in the user cache if the domain controller cannot be reached. If RAWeb is unable to load group memberships from the domain, the group membership cached in the user cache will be used instead. When the user cache is enabled and the domain controller cannot be accessed, the authentication mechanism can also sign in using the cached domain credentials stored by the Windows machine with RAWeb installed. Instructions for enabling are below:</p><details><summary>Instructions</summary><p>If you are able to sign in to RAWeb as an administrative user:</p><ol><li>Open the RAWeb web app.</li><li>Go to the <strong>Settings</strong> page and click the <strong>Policies</strong> tab.</li><li>Set the <strong>Enable the user cache</strong> policy state to <strong>Enabled</strong>.</li><li>Click <strong>OK</strong> to apply the policy.</li></ol><p>Otherwise, enable the policy via IIS Manager:</p><ol><li>Open <strong>Internet Information Services (IIS) Manager</strong>.</li><li>In the <strong>Connections</strong> pane, find your installation of RAWeb and click it.</li><li>Open <strong>Application Settings</strong>.</li><li>In the <strong>Actions</strong> pane, click <strong>Add…</strong>.</li><li>For <strong>Name</strong>, specify <em>UserCache.Enabled</em>. For <strong>Value</strong>, specify <em>true</em>.</li><li>Click <strong>OK</strong> to apply the policy.</li></ol></details>`,2)]))}},Fo=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/window-controls.dark-CnuJSFXc.webp`,Io=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/window-controls-C6XL_qA2.webp`,Lo=e({default:()=>Uo,nav_title:()=>Ho,title:()=>Vo}),Ro=Fo,zo=Io,Bo={class:`markdown-body`},Vo=`Supported web clients`,Ho=`Web clients`,Uo={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Supported web clients`,nav_title:`Web clients`}}),(e,t)=>(z(),v(`div`,Bo,[...t[0]||=[f(`<p>RAWeb’s web interface utilizes modern web technologies to provide a responsive and user-friendly experience. To ensure optimal performance and compatibility, it is important to use a supported web browser. RAWeb hides or disables certain features when accessed from unsupported or partially-supported browsers.</p><table><thead><tr><th>Required web technology</th><th>Description</th><th>Supported browsers</th></tr></thead><tbody><tr><td><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme#browser_compatibility" target="_blank" rel="noopener noreferrer"><code>prefers-color-scheme</code></a> media query</td><td>Used to detect dark mode preference and adjust the interface accordingly.</td><td>Edge 79+, Chrome 76+, Firefox 67+, Safari 12.1+</td></tr><tr><td><a href="https://developer.mozilla.org/en-US/docs/Web/API/Crypto/subtle#browser_compatibility" target="_blank" rel="noopener noreferrer">Subtle crypto</a></td><td>Used for generating hashes for the resource manager.</td><td>Edge 12+, Chrome 37+, Firefox 34+, Safari 11+</td></tr><tr><td><a href="https://caniuse.com/css-anchor-positioning" target="_blank" rel="noopener noreferrer">CSS anchor positioning</a></td><td>Used for all dropdown and context menus in the web interface.</td><td>Edge 125+, Chrome 125+, Safari 26+</td></tr><tr><td><a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/requestClose#browser_compatibility" target="_blank" rel="noopener noreferrer"><code>dialog.requestClose()</code></a></td><td>Required for dialogs in the web interface.</td><td>Edge 134+, Chrome 134+, Firefox 139+, Safari 18.4+</td></tr><tr><td><a href="https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API" target="_blank" rel="noopener noreferrer">Service Workers</a></td><td>Used for stale-while-revalidate caching logic, which allows RAWeb to load quickly after the first page load. The cache is discarded whenever a user signs out.</td><td>Edge 17+, Chrome 45+, Firefox 138+, Safari 11.1+</td></tr><tr><td><a href="https://caniuse.com/?search=window+controls+overlay" target="_blank" rel="noopener noreferrer">Window Controls Overlay</a></td><td>Allows RAWeb’s web interface to combine its titlebar with the OS titlebar when in PWA mode</td><td>Edge 105+, Chrome 105+</td></tr></tbody></table><h2>CSS anchor positioning</h2><p>Firefox does not currently support CSS anchor positioning.</p><p>The version of Safari released Fall 2025 is the first version to support CSS anchor positioning. As a result, users accessing RAWeb with Firefox or older versions of Safari will experience limited functionality in dropdown and context menus. Specifically, these menus will not be displayed.</p><ul><li>Menus for apps and devices will not appear.</li><li>It will not be possible to add or remove favorites.</li><li>The connection method dialog will not show an option to remember the selected method.</li><li>The menus in the resource manager will appear at the top-left corner of the screen instead of next to the menu source.</li></ul><h2>dialog.requestClose()</h2><p>Support for <code>&lt;dialog&gt;</code> and <code>dialog.requestClose()</code> are new features that were added to web browsers in 2025. As a result, users accessing RAWeb with older browsers will be unable to use dialogs in the web interface.</p><ul><li>The option to view properties for apps and devices will not appear.</li><li>The connection method dialog will not appear. Users will be connected using the default method without being prompted (usually RDP file download).</li><li>Dialogs on the policy page may not open correctly.</li><li>The resource manager functionality may be broken.</li></ul><h2>Window Controls Overlay</h2><p>On chromium-based browsers (e.g., Edge, Chrome), RAWeb can utilize the Window Controls Overlay feature when installed as a Progressive Web App (PWA). This allows RAWeb to integrate its titlebar with the operating system’s titlebar, providing a more seamless user experience.</p><p>To take advantage of this feature:</p><ol><li>Install RAWeb as a PWA by clicking the install icon in the address bar of your browser.</li><li>Launch RAWeb from your desktop or start menu.</li><li>Click the up chevron icon in the titlebar to toggle between integrated and standard titlebar modes.</li></ol><p><em>Note the RAWeb-provided buttons and browser-provided buttons in the shared titlebar:</em></p>`,14),b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:Ro}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:zo}),b(`img`,{width:`900`,src:Io,alt:`A screenshot of the RAWeb sign in page when anonymous authentication is allowed`,border:`1`,height:`566`,xmlns:`http://www.w3.org/1999/xhtml`})],-1)]]))}},Wo=e({default:()=>qo,title:()=>Ko}),Go={class:`markdown-body`},Ko=`Uninstall RAWeb`,qo={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Uninstall RAWeb`}}),(e,t)=>{let n=Q(`CodeBlock`);return z(),v(`div`,Go,[t[2]||=f(`<h2>For v2026.05.x.x and later</h2><ol><li>Right click the Start button and select <strong>Installed apps</strong>. On some versions, it may be called <strong>Apps and Features</strong> or <strong>Programs and Features</strong>.</li><li>In the list of installed apps, find your RAWeb installation and click it. The name will be in the format <em>RAWeb (IIS web site name) (path in IIS web site)</em>. For standard installations, the name is <em>RAWeb (Default Web Site) (RAWeb)</em>.</li><li>Click the <strong>Uninstall</strong> button and follow the prompts to uninstall RAWeb.</li></ol><h2>For v2026.03.29.0 and earlier</h2><p><strong>Part 1. Remove from RAWeb virtual application</strong></p><ol><li>Open Internet Information Services (IIS) Manager.</li><li>In the <strong>Connections</strong> pane, expand <strong><em>Your device name</em> &gt; Sites &gt; Default Web Site</strong>.</li><li>Right click <strong>RAWeb</strong> and choose <strong>Remove</strong>.</li><li>In the <strong>Confirm Remove</strong> dialog, choose <strong>Yes</strong>.</li><li>Run <code>sc stop RAWebManagementService</code> and <code>sc delete RAWebManagementService</code> in cmd.exe to remove RAWeb Management Service.</li></ol><p><strong>Part 2. Remove installed files</strong></p><ol><li>Open <strong>File Explorer</strong>.</li><li>Navigate to <strong>C:\\inetpub</strong>.</li><li>Delete the <strong>RAWeb</strong> folder.</li></ol><p><strong>Part 3. Remove Internet Information Services Manager</strong></p><p><em>Only perform these steps if you do not have other IIS websites.</em></p><ol><li>Open PowerShell as an administrator <ul><li>Press the Windows key + X, then select PowerShell (Administrator) or Terminal (Administrator).</li></ul></li><li>Copy and paste the code below, then press enter.</li></ol>`,10),b(`blockquote`,null,[t[0]||=b(`p`,null,`For Windows Server:`,-1),E(n,{code:`Uninstall-WindowsFeature -Name Web-Server, Web-Asp-Net45, Web-Windows-Auth, Web-Http-Redirect, Web-Mgmt-Console, Web-Basic-Auth
`})]),b(`blockquote`,null,[t[1]||=b(`p`,null,`For other versions of Windows:`,-1),E(n,{code:`Disable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole,IIS-WebServer,IIS-CommonHttpFeatures,IIS-HttpErrors,IIS-HttpRedirect,IIS-ApplicationDevelopment,IIS-Security,IIS-RequestFiltering,IIS-NetFxExtensibility45,IIS-HealthAndDiagnostics,IIS-HttpLogging,IIS-Performance,IIS-WebServerManagementTools,IIS-StaticContent,IIS-DefaultDocument,IIS-DirectoryBrowsing,IIS-ASPNET45,IIS-ISAPIExtensions,IIS-ISAPIFilter,IIS-HttpCompressionStatic,IIS-ManagementConsole,IIS-WindowsAuthentication,NetFx4-AdvSrvs,NetFx4Extended-ASPNET45,IIS-BasicAuthentication
`})])])}}},Jo=e({default:()=>Qo,nav_title:()=>Zo,title:()=>Xo}),Yo={class:`markdown-body`},Xo=`Capabilities and considerations for the web client`,Zo=`Capabilities and considerations`,Qo={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Capabilities and considerations for the web client`,nav_title:`Capabilities and considerations`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`CodeBlock`);return z(),v(`div`,Yo,[t[36]||=b(`h2`,null,`Making connections`,-1),t[37]||=b(`p`,null,[w(`Every RDP file contains an address for the terminal server. Normally, users who launch an RDP file must ensure that the terminal server is accessible from their device. However, when using the web client, users connect to the RAWeb server instead of the terminal server. The RAWeb server then forwards the connection to the terminal server on behalf of the user. This means that users can connect to their desktops and applications through the web client even if their devices do not have direct access to the terminal server, as long as they can access the RAWeb server. `),b(`strong`,null,`Therefore, you must ensure that the RAWeb server has access to the terminal servers that your RDP files reference`),w(`.`)],-1),t[38]||=b(`h3`,null,`Gateway connections`,-1),b(`p`,null,[t[1]||=w(`Just like Microsoft’s Remote Desktop clients, the web client requires gateway servers to have a valid, trusted certificate. If the certificate is untrusted, the connection will be automatically closed. If you need to allow users to ignore untrusted gateway certificates, you can enable the `,-1),t[2]||=b(`code`,null,`GuacdWebClient.Security.AllowIgnoreGatewayCertErrors`,-1),t[3]||=w(` policy. See `,-1),E(n,{to:`/docs/policies/gateway-certs/`},{default:N(()=>[...t[0]||=[w(`Allow ignoring gateway certificate errors in the web client`,-1)]]),_:1}),t[4]||=w(` for more details.`,-1)]),t[39]||=f(`<p>RAWeb’s web client only supports the following <code>gatewayusagemethod:i:</code> values in RDP files. All other values will be treated as <code>0</code> (Do not use a gateway server):</p><ul><li><code>0</code> - Do not use a gateway server</li><li><code>1</code> - Always use a gateway server</li><li><code>2</code> - Use a gateway server if no direct connection is possible</li></ul><h2>Clipboard support</h2><p>The web client supports synchronizing clipboard data between the client device and the remote desktop. At this time, only the plain text form of the clipboard data will be synchronized. If the clipboard data does not contain a plain text representation, it will not be synchronized. For example, if a user copies an image to their clipboard, that image will not be synchronized to the remote desktop because it does not have a plain text representation. If a user copies formatted text that contains both a plain text and a rich text representation, only the plain text portion will be synchronized to the remote desktop.</p><p>Some terminal servers may have an issue where clipboard data will stop synchronizing after a certain number of connections have occurred. If you encounter this issue, you can resolve it by restarting the <code>rdpclip.exe</code> process on the terminal server. To do this, sign in to the terminal server, launch a terminal (e.g. Command Prompt or PowerShell), and run the following commands:</p>`,5),E(r,{code:`taskkill /IM rdpclip.exe /F
start rdpclip.exe
`}),t[40]||=b(`h2`,null,`Copyright and license requirements`,-1),t[41]||=b(`p`,null,`Web connections depend on guacd.wsl, which is a minimal version of the Guacamole daemon (guacd) built by RAWeb for use in WSL2. The following disclaimers and license reproductions are required for RAWeb to distribute guacd.wsl:`,-1),b(`details`,null,[t[5]||=b(`summary`,null,`Disclaimers and licenses`,-1),t[6]||=b(`h3`,null,`guacamole-server`,-1),E(r,{code:`Apache Guacamole
Copyright 2020 The Apache Software Foundation

This product includes software developed at
The Apache Software Foundation (http://www.apache.org/).
`}),E(r,{code:`
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
`}),t[7]||=b(`h4`,null,`brotli-libs`,-1),E(r,{code:`Copyright (c) 2009, 2010, 2013-2016 by the Brotli Authors.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`}),t[8]||=b(`h4`,null,`cairo`,-1),E(r,{code:`Cairo is free software.

Every source file in the implementation[*] of cairo is available to be
redistributed and/or modified under the terms of either the GNU Lesser
General Public License (LGPL) version 2.1 or the Mozilla Public
License (MPL) version 1.1.  Some files are available under more
liberal terms, but we believe that in all cases, each file may be used
under either the LGPL or the MPL.

See the following files in this directory for the precise terms and
conditions of either license:

	COPYING-LGPL-2.1
	COPYING-MPL-1.1

Please see each file in the implementation for copyright and licensing
information, (in the opening comment of each file).

[*] The implementation of cairo is contained entirely within the "src"
directory of the cairo source distribution. There are other components
of the cairo source distribution (such as the "test", "util", and "perf")
that are auxiliary to the library itself. None of the source code in these
directories contributes to a build of the cairo library itself, (libcairo.so
or cairo.dll or similar).

These auxiliary components are also free software, but may be under
different license terms than cairo itself. For example, most of the
test cases in the perf and test directories are made available under
an MIT license to simplify any use of this code for reference purposes
in using cairo itself. Other files might be available under the GNU
General Public License (GPL), for example. Again, please see the COPYING
file under each directory and the opening comment of each file for copyright
and licensing information.
`}),E(r,{code:`
                  GNU LESSER GENERAL PUBLIC LICENSE
                       Version 2.1, February 1999

 Copyright (C) 1991, 1999 Free Software Foundation, Inc.
     51 Franklin Street, Suite 500, Boston, MA 02110-1335, USA
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

[This is the first released version of the Lesser GPL.  It also counts
 as the successor of the GNU Library Public License, version 2, hence
 the version number 2.1.]

                            Preamble

  The licenses for most software are designed to take away your
freedom to share and change it.  By contrast, the GNU General Public
Licenses are intended to guarantee your freedom to share and change
free software--to make sure the software is free for all its users.

  This license, the Lesser General Public License, applies to some
specially designated software packages--typically libraries--of the
Free Software Foundation and other authors who decide to use it.  You
can use it too, but we suggest you first think carefully about whether
this license or the ordinary General Public License is the better
strategy to use in any particular case, based on the explanations
below.

  When we speak of free software, we are referring to freedom of use,
not price.  Our General Public Licenses are designed to make sure that
you have the freedom to distribute copies of free software (and charge
for this service if you wish); that you receive source code or can get
it if you want it; that you can change the software and use pieces of
it in new free programs; and that you are informed that you can do
these things.

  To protect your rights, we need to make restrictions that forbid
distributors to deny you these rights or to ask you to surrender these
rights.  These restrictions translate to certain responsibilities for
you if you distribute copies of the library or if you modify it.

  For example, if you distribute copies of the library, whether gratis
or for a fee, you must give the recipients all the rights that we gave
you.  You must make sure that they, too, receive or can get the source
code.  If you link other code with the library, you must provide
complete object files to the recipients, so that they can relink them
with the library after making changes to the library and recompiling
it.  And you must show them these terms so they know their rights.

  We protect your rights with a two-step method: (1) we copyright the
library, and (2) we offer you this license, which gives you legal
permission to copy, distribute and/or modify the library.

  To protect each distributor, we want to make it very clear that
there is no warranty for the free library.  Also, if the library is
modified by someone else and passed on, the recipients should know
that what they have is not the original version, so that the original
author's reputation will not be affected by problems that might be
introduced by others.
\f
  Finally, software patents pose a constant threat to the existence of
any free program.  We wish to make sure that a company cannot
effectively restrict the users of a free program by obtaining a
restrictive license from a patent holder.  Therefore, we insist that
any patent license obtained for a version of the library must be
consistent with the full freedom of use specified in this license.

  Most GNU software, including some libraries, is covered by the
ordinary GNU General Public License.  This license, the GNU Lesser
General Public License, applies to certain designated libraries, and
is quite different from the ordinary General Public License.  We use
this license for certain libraries in order to permit linking those
libraries into non-free programs.

  When a program is linked with a library, whether statically or using
a shared library, the combination of the two is legally speaking a
combined work, a derivative of the original library.  The ordinary
General Public License therefore permits such linking only if the
entire combination fits its criteria of freedom.  The Lesser General
Public License permits more lax criteria for linking other code with
the library.

  We call this license the "Lesser" General Public License because it
does Less to protect the user's freedom than the ordinary General
Public License.  It also provides other free software developers Less
of an advantage over competing non-free programs.  These disadvantages
are the reason we use the ordinary General Public License for many
libraries.  However, the Lesser license provides advantages in certain
special circumstances.

  For example, on rare occasions, there may be a special need to
encourage the widest possible use of a certain library, so that it
becomes a de-facto standard.  To achieve this, non-free programs must
be allowed to use the library.  A more frequent case is that a free
library does the same job as widely used non-free libraries.  In this
case, there is little to gain by limiting the free library to free
software only, so we use the Lesser General Public License.

  In other cases, permission to use a particular library in non-free
programs enables a greater number of people to use a large body of
free software.  For example, permission to use the GNU C Library in
non-free programs enables many more people to use the whole GNU
operating system, as well as its variant, the GNU/Linux operating
system.

  Although the Lesser General Public License is Less protective of the
users' freedom, it does ensure that the user of a program that is
linked with the Library has the freedom and the wherewithal to run
that program using a modified version of the Library.

  The precise terms and conditions for copying, distribution and
modification follow.  Pay close attention to the difference between a
"work based on the library" and a "work that uses the library".  The
former contains code derived from the library, whereas the latter must
be combined with the library in order to run.
\f
                  GNU LESSER GENERAL PUBLIC LICENSE
   TERMS AND CONDITIONS FOR COPYING, DISTRIBUTION AND MODIFICATION

  0. This License Agreement applies to any software library or other
program which contains a notice placed by the copyright holder or
other authorized party saying it may be distributed under the terms of
this Lesser General Public License (also called "this License").
Each licensee is addressed as "you".

  A "library" means a collection of software functions and/or data
prepared so as to be conveniently linked with application programs
(which use some of those functions and data) to form executables.

  The "Library", below, refers to any such software library or work
which has been distributed under these terms.  A "work based on the
Library" means either the Library or any derivative work under
copyright law: that is to say, a work containing the Library or a
portion of it, either verbatim or with modifications and/or translated
straightforwardly into another language.  (Hereinafter, translation is
included without limitation in the term "modification".)

  "Source code" for a work means the preferred form of the work for
making modifications to it.  For a library, complete source code means
all the source code for all modules it contains, plus any associated
interface definition files, plus the scripts used to control
compilation and installation of the library.

  Activities other than copying, distribution and modification are not
covered by this License; they are outside its scope.  The act of
running a program using the Library is not restricted, and output from
such a program is covered only if its contents constitute a work based
on the Library (independent of the use of the Library in a tool for
writing it).  Whether that is true depends on what the Library does
and what the program that uses the Library does.

  1. You may copy and distribute verbatim copies of the Library's
complete source code as you receive it, in any medium, provided that
you conspicuously and appropriately publish on each copy an
appropriate copyright notice and disclaimer of warranty; keep intact
all the notices that refer to this License and to the absence of any
warranty; and distribute a copy of this License along with the
Library.

  You may charge a fee for the physical act of transferring a copy,
and you may at your option offer warranty protection in exchange for a
fee.
\f
  2. You may modify your copy or copies of the Library or any portion
of it, thus forming a work based on the Library, and copy and
distribute such modifications or work under the terms of Section 1
above, provided that you also meet all of these conditions:

    a) The modified work must itself be a software library.

    b) You must cause the files modified to carry prominent notices
    stating that you changed the files and the date of any change.

    c) You must cause the whole of the work to be licensed at no
    charge to all third parties under the terms of this License.

    d) If a facility in the modified Library refers to a function or a
    table of data to be supplied by an application program that uses
    the facility, other than as an argument passed when the facility
    is invoked, then you must make a good faith effort to ensure that,
    in the event an application does not supply such function or
    table, the facility still operates, and performs whatever part of
    its purpose remains meaningful.

    (For example, a function in a library to compute square roots has
    a purpose that is entirely well-defined independent of the
    application.  Therefore, Subsection 2d requires that any
    application-supplied function or table used by this function must
    be optional: if the application does not supply it, the square
    root function must still compute square roots.)

These requirements apply to the modified work as a whole.  If
identifiable sections of that work are not derived from the Library,
and can be reasonably considered independent and separate works in
themselves, then this License, and its terms, do not apply to those
sections when you distribute them as separate works.  But when you
distribute the same sections as part of a whole which is a work based
on the Library, the distribution of the whole must be on the terms of
this License, whose permissions for other licensees extend to the
entire whole, and thus to each and every part regardless of who wrote
it.

Thus, it is not the intent of this section to claim rights or contest
your rights to work written entirely by you; rather, the intent is to
exercise the right to control the distribution of derivative or
collective works based on the Library.

In addition, mere aggregation of another work not based on the Library
with the Library (or with a work based on the Library) on a volume of
a storage or distribution medium does not bring the other work under
the scope of this License.

  3. You may opt to apply the terms of the ordinary GNU General Public
License instead of this License to a given copy of the Library.  To do
this, you must alter all the notices that refer to this License, so
that they refer to the ordinary GNU General Public License, version 2,
instead of to this License.  (If a newer version than version 2 of the
ordinary GNU General Public License has appeared, then you can specify
that version instead if you wish.)  Do not make any other change in
these notices.
\f
  Once this change is made in a given copy, it is irreversible for
that copy, so the ordinary GNU General Public License applies to all
subsequent copies and derivative works made from that copy.

  This option is useful when you wish to copy part of the code of
the Library into a program that is not a library.

  4. You may copy and distribute the Library (or a portion or
derivative of it, under Section 2) in object code or executable form
under the terms of Sections 1 and 2 above provided that you accompany
it with the complete corresponding machine-readable source code, which
must be distributed under the terms of Sections 1 and 2 above on a
medium customarily used for software interchange.

  If distribution of object code is made by offering access to copy
from a designated place, then offering equivalent access to copy the
source code from the same place satisfies the requirement to
distribute the source code, even though third parties are not
compelled to copy the source along with the object code.

  5. A program that contains no derivative of any portion of the
Library, but is designed to work with the Library by being compiled or
linked with it, is called a "work that uses the Library".  Such a
work, in isolation, is not a derivative work of the Library, and
therefore falls outside the scope of this License.

  However, linking a "work that uses the Library" with the Library
creates an executable that is a derivative of the Library (because it
contains portions of the Library), rather than a "work that uses the
library".  The executable is therefore covered by this License.
Section 6 states terms for distribution of such executables.

  When a "work that uses the Library" uses material from a header file
that is part of the Library, the object code for the work may be a
derivative work of the Library even though the source code is not.
Whether this is true is especially significant if the work can be
linked without the Library, or if the work is itself a library.  The
threshold for this to be true is not precisely defined by law.

  If such an object file uses only numerical parameters, data
structure layouts and accessors, and small macros and small inline
functions (ten lines or less in length), then the use of the object
file is unrestricted, regardless of whether it is legally a derivative
work.  (Executables containing this object code plus portions of the
Library will still fall under Section 6.)

  Otherwise, if the work is a derivative of the Library, you may
distribute the object code for the work under the terms of Section 6.
Any executables containing that work also fall under Section 6,
whether or not they are linked directly with the Library itself.
\f
  6. As an exception to the Sections above, you may also combine or
link a "work that uses the Library" with the Library to produce a
work containing portions of the Library, and distribute that work
under terms of your choice, provided that the terms permit
modification of the work for the customer's own use and reverse
engineering for debugging such modifications.

  You must give prominent notice with each copy of the work that the
Library is used in it and that the Library and its use are covered by
this License.  You must supply a copy of this License.  If the work
during execution displays copyright notices, you must include the
copyright notice for the Library among them, as well as a reference
directing the user to the copy of this License.  Also, you must do one
of these things:

    a) Accompany the work with the complete corresponding
    machine-readable source code for the Library including whatever
    changes were used in the work (which must be distributed under
    Sections 1 and 2 above); and, if the work is an executable linked
    with the Library, with the complete machine-readable "work that
    uses the Library", as object code and/or source code, so that the
    user can modify the Library and then relink to produce a modified
    executable containing the modified Library.  (It is understood
    that the user who changes the contents of definitions files in the
    Library will not necessarily be able to recompile the application
    to use the modified definitions.)

    b) Use a suitable shared library mechanism for linking with the
    Library.  A suitable mechanism is one that (1) uses at run time a
    copy of the library already present on the user's computer system,
    rather than copying library functions into the executable, and (2)
    will operate properly with a modified version of the library, if
    the user installs one, as long as the modified version is
    interface-compatible with the version that the work was made with.

    c) Accompany the work with a written offer, valid for at least
    three years, to give the same user the materials specified in
    Subsection 6a, above, for a charge no more than the cost of
    performing this distribution.

    d) If distribution of the work is made by offering access to copy
    from a designated place, offer equivalent access to copy the above
    specified materials from the same place.

    e) Verify that the user has already received a copy of these
    materials or that you have already sent this user a copy.

  For an executable, the required form of the "work that uses the
Library" must include any data and utility programs needed for
reproducing the executable from it.  However, as a special exception,
the materials to be distributed need not include anything that is
normally distributed (in either source or binary form) with the major
components (compiler, kernel, and so on) of the operating system on
which the executable runs, unless that component itself accompanies
the executable.

  It may happen that this requirement contradicts the license
restrictions of other proprietary libraries that do not normally
accompany the operating system.  Such a contradiction means you cannot
use both them and the Library together in an executable that you
distribute.
\f
  7. You may place library facilities that are a work based on the
Library side-by-side in a single library together with other library
facilities not covered by this License, and distribute such a combined
library, provided that the separate distribution of the work based on
the Library and of the other library facilities is otherwise
permitted, and provided that you do these two things:

    a) Accompany the combined library with a copy of the same work
    based on the Library, uncombined with any other library
    facilities.  This must be distributed under the terms of the
    Sections above.

    b) Give prominent notice with the combined library of the fact
    that part of it is a work based on the Library, and explaining
    where to find the accompanying uncombined form of the same work.

  8. You may not copy, modify, sublicense, link with, or distribute
the Library except as expressly provided under this License.  Any
attempt otherwise to copy, modify, sublicense, link with, or
distribute the Library is void, and will automatically terminate your
rights under this License.  However, parties who have received copies,
or rights, from you under this License will not have their licenses
terminated so long as such parties remain in full compliance.

  9. You are not required to accept this License, since you have not
signed it.  However, nothing else grants you permission to modify or
distribute the Library or its derivative works.  These actions are
prohibited by law if you do not accept this License.  Therefore, by
modifying or distributing the Library (or any work based on the
Library), you indicate your acceptance of this License to do so, and
all its terms and conditions for copying, distributing or modifying
the Library or works based on it.

  10. Each time you redistribute the Library (or any work based on the
Library), the recipient automatically receives a license from the
original licensor to copy, distribute, link with or modify the Library
subject to these terms and conditions.  You may not impose any further
restrictions on the recipients' exercise of the rights granted herein.
You are not responsible for enforcing compliance by third parties with
this License.
\f
  11. If, as a consequence of a court judgment or allegation of patent
infringement or for any other reason (not limited to patent issues),
conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot
distribute so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you
may not distribute the Library at all.  For example, if a patent
license would not permit royalty-free redistribution of the Library by
all those who receive copies directly or indirectly through you, then
the only way you could satisfy both it and this License would be to
refrain entirely from distribution of the Library.

If any portion of this section is held invalid or unenforceable under
any particular circumstance, the balance of the section is intended to
apply, and the section as a whole is intended to apply in other
circumstances.

It is not the purpose of this section to induce you to infringe any
patents or other property right claims or to contest validity of any
such claims; this section has the sole purpose of protecting the
integrity of the free software distribution system which is
implemented by public license practices.  Many people have made
generous contributions to the wide range of software distributed
through that system in reliance on consistent application of that
system; it is up to the author/donor to decide if he or she is willing
to distribute software through any other system and a licensee cannot
impose that choice.

This section is intended to make thoroughly clear what is believed to
be a consequence of the rest of this License.

  12. If the distribution and/or use of the Library is restricted in
certain countries either by patents or by copyrighted interfaces, the
original copyright holder who places the Library under this License
may add an explicit geographical distribution limitation excluding those
countries, so that distribution is permitted only in or among
countries not thus excluded.  In such case, this License incorporates
the limitation as if written in the body of this License.

  13. The Free Software Foundation may publish revised and/or new
versions of the Lesser General Public License from time to time.
Such new versions will be similar in spirit to the present version,
but may differ in detail to address new problems or concerns.

Each version is given a distinguishing version number.  If the Library
specifies a version number of this License which applies to it and
"any later version", you have the option of following the terms and
conditions either of that version or of any later version published by
the Free Software Foundation.  If the Library does not specify a
license version number, you may choose any version ever published by
the Free Software Foundation.
\f
  14. If you wish to incorporate parts of the Library into other free
programs whose distribution conditions are incompatible with these,
write to the author to ask for permission.  For software which is
copyrighted by the Free Software Foundation, write to the Free
Software Foundation; we sometimes make exceptions for this.  Our
decision will be guided by the two goals of preserving the free status
of all derivatives of our free software and of promoting the sharing
and reuse of software generally.

                            NO WARRANTY

  15. BECAUSE THE LIBRARY IS LICENSED FREE OF CHARGE, THERE IS NO
WARRANTY FOR THE LIBRARY, TO THE EXTENT PERMITTED BY APPLICABLE LAW.
EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS AND/OR
OTHER PARTIES PROVIDE THE LIBRARY "AS IS" WITHOUT WARRANTY OF ANY
KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE
LIBRARY IS WITH YOU.  SHOULD THE LIBRARY PROVE DEFECTIVE, YOU ASSUME
THE COST OF ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN
WRITING WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MAY MODIFY
AND/OR REDISTRIBUTE THE LIBRARY AS PERMITTED ABOVE, BE LIABLE TO YOU
FOR DAMAGES, INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR
CONSEQUENTIAL DAMAGES ARISING OUT OF THE USE OR INABILITY TO USE THE
LIBRARY (INCLUDING BUT NOT LIMITED TO LOSS OF DATA OR DATA BEING
RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD PARTIES OR A
FAILURE OF THE LIBRARY TO OPERATE WITH ANY OTHER SOFTWARE), EVEN IF
SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH
DAMAGES.

                     END OF TERMS AND CONDITIONS
\f
           How to Apply These Terms to Your New Libraries

  If you develop a new library, and you want it to be of the greatest
possible use to the public, we recommend making it free software that
everyone can redistribute and change.  You can do so by permitting
redistribution under these terms (or, alternatively, under the terms
of the ordinary General Public License).

  To apply these terms, attach the following notices to the library.
It is safest to attach them to the start of each source file to most
effectively convey the exclusion of warranty; and each file should
have at least the "copyright" line and a pointer to where the full
notice is found.


    <one line to give the library's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This library is free software; you can redistribute it and/or
    modify it under the terms of the GNU Lesser General Public
    License as published by the Free Software Foundation; either
    version 2.1 of the License, or (at your option) any later version.

    This library is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
    Lesser General Public License for more details.

    You should have received a copy of the GNU Lesser General Public
    License along with this library; if not, write to the Free Software
    Foundation, Inc., 51 Franklin Street, Suite 500, Boston, MA 02110-1335, USA

Also add information on how to contact you by electronic and paper mail.

You should also get your employer (if you work as a programmer) or
your school, if any, to sign a "copyright disclaimer" for the library,
if necessary.  Here is a sample; alter the names:

  Yoyodyne, Inc., hereby disclaims all copyright interest in the
  library \`Frob' (a library for tweaking knobs) written by James
  Random Hacker.

  <signature of Ty Coon>, 1 April 1990
  Ty Coon, President of Vice

That's all there is to it!
`}),t[9]||=b(`h4`,null,`fontconfig`,-1),E(r,{code:`fontconfig/COPYING

Copyright © 2000,2001,2002,2003,2004,2006,2007 Keith Packard
Copyright © 2005 Patrick Lam
Copyright © 2007 Dwayne Bailey and Translate.org.za
Copyright © 2009 Roozbeh Pournader
Copyright © 2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020 Red Hat, Inc.
Copyright © 2008 Danilo Šegan
Copyright © 2012 Google, Inc.


Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of the author(s) not be used in
advertising or publicity pertaining to distribution of the software without
specific, written prior permission.  The authors make no
representations about the suitability of this software for any purpose.  It
is provided "as is" without express or implied warranty.

THE AUTHOR(S) DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL THE AUTHOR(S) BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE,
DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.


--------------------------------------------------------------------------------
fontconfig/fc-case/CaseFolding.txt

© 2019 Unicode®, Inc.
Unicode and the Unicode Logo are registered trademarks of Unicode, Inc. in the U.S. and other countries.
For terms of use, see http://www.unicode.org/terms_of_use.html


--------------------------------------------------------------------------------
fontconfig/src/fcatomic.h

/*
 * Mutex operations.  Originally copied from HarfBuzz.
 *
 * Copyright © 2007  Chris Wilson
 * Copyright © 2009,2010  Red Hat, Inc.
 * Copyright © 2011,2012,2013  Google, Inc.
 *
 * Permission is hereby granted, without written agreement and without
 * license or royalty fees, to use, copy, modify, and distribute this
 * software and its documentation for any purpose, provided that the
 * above copyright notice and the following two paragraphs appear in
 * all copies of this software.
 *
 * IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE TO ANY PARTY FOR
 * DIRECT, INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES
 * ARISING OUT OF THE USE OF THIS SOFTWARE AND ITS DOCUMENTATION, EVEN
 * IF THE COPYRIGHT HOLDER HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH
 * DAMAGE.
 *
 * THE COPYRIGHT HOLDER SPECIFICALLY DISCLAIMS ANY WARRANTIES, INCLUDING,
 * BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
 * FITNESS FOR A PARTICULAR PURPOSE.  THE SOFTWARE PROVIDED HEREUNDER IS
 * ON AN "AS IS" BASIS, AND THE COPYRIGHT HOLDER HAS NO OBLIGATION TO
 * PROVIDE MAINTENANCE, SUPPORT, UPDATES, ENHANCEMENTS, OR MODIFICATIONS.
 *
 * Contributor(s):
 *	Chris Wilson <chris@chris-wilson.co.uk>
 * Red Hat Author(s): Behdad Esfahbod
 * Google Author(s): Behdad Esfahbod
 */


--------------------------------------------------------------------------------
fontconfig/src/fcfoundry.h

/*
  Copyright © 2002-2003 by Juliusz Chroboczek

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in
  all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
  THE SOFTWARE.
*/


--------------------------------------------------------------------------------
fontconfig/src/fcmd5.h

/*
 * This code implements the MD5 message-digest algorithm.
 * The algorithm is due to Ron Rivest.  This code was
 * written by Colin Plumb in 1993, no copyright is claimed.
 * This code is in the public domain; do with it what you wish.
 *
 * Equivalent code is available from RSA Data Security, Inc.
 * This code has been tested against that, and is equivalent,
 * except that you don't need to include two pages of legalese
 * with every copy.
 *
 * To compute the message digest of a chunk of bytes, declare an
 * MD5Context structure, pass it to MD5Init, call MD5Update as
 * needed on buffers full of bytes, and then call MD5Final, which
 * will fill a supplied 16-byte array with the digest.
 */


--------------------------------------------------------------------------------
fontconfig/src/fcmutex.h

/*
 * Atomic int and pointer operations.  Originally copied from HarfBuzz.
 *
 * Copyright © 2007  Chris Wilson
 * Copyright © 2009,2010  Red Hat, Inc.
 * Copyright © 2011,2012,2013  Google, Inc.
 *
 * Permission is hereby granted, without written agreement and without
 * license or royalty fees, to use, copy, modify, and distribute this
 * software and its documentation for any purpose, provided that the
 * above copyright notice and the following two paragraphs appear in
 * all copies of this software.
 *
 * IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE TO ANY PARTY FOR
 * DIRECT, INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES
 * ARISING OUT OF THE USE OF THIS SOFTWARE AND ITS DOCUMENTATION, EVEN
 * IF THE COPYRIGHT HOLDER HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH
 * DAMAGE.
 *
 * THE COPYRIGHT HOLDER SPECIFICALLY DISCLAIMS ANY WARRANTIES, INCLUDING,
 * BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND
 * FITNESS FOR A PARTICULAR PURPOSE.  THE SOFTWARE PROVIDED HEREUNDER IS
 * ON AN "AS IS" BASIS, AND THE COPYRIGHT HOLDER HAS NO OBLIGATION TO
 * PROVIDE MAINTENANCE, SUPPORT, UPDATES, ENHANCEMENTS, OR MODIFICATIONS.
 *
 * Contributor(s):
 *	Chris Wilson <chris@chris-wilson.co.uk>
 * Red Hat Author(s): Behdad Esfahbod
 * Google Author(s): Behdad Esfahbod
 */


--------------------------------------------------------------------------------
fontconfig/src/ftglue.[ch]

/* ftglue.c: Glue code for compiling the OpenType code from
 *           FreeType 1 using only the public API of FreeType 2
 *
 * By David Turner, The FreeType Project (www.freetype.org)
 *
 * This code is explicitely put in the public domain
 *
 * ==========================================================================
 *
 * the OpenType parser codes was originally written as an extension to
 * FreeType 1.x. As such, its source code was embedded within the library,
 * and used many internal FreeType functions to deal with memory and
 * stream i/o.
 *
 * When it was 'salvaged' for Pango and Qt, the code was "ported" to FreeType 2,
 * which basically means that some macro tricks were performed in order to
 * directly access FT2 _internal_ functions.
 *
 * these functions were never part of FT2 public API, and _did_ change between
 * various releases. This created chaos for many users: when they upgraded the
 * FreeType library on their system, they couldn't run Gnome anymore since
 * Pango refused to link.
 *
 * Very fortunately, it's possible to completely avoid this problem because
 * the FT_StreamRec and FT_MemoryRec structure types, which describe how
 * memory and stream implementations interface with the rest of the font
 * library, have always been part of the public API, and never changed.
 *
 * What we do thus is re-implement, within the OpenType parser, the few
 * functions that depend on them. This only adds one or two kilobytes of
 * code, and ensures that the parser can work with _any_ version
 * of FreeType installed on your system. How sweet... !
 *
 * Note that we assume that Pango doesn't use any other internal functions
 * from FreeType. It used to in old versions, but this should no longer
 * be the case. (crossing my fingers).
 *
 *  - David Turner
 *  - The FreeType Project  (www.freetype.org)
 *
 * PS: This "glue" code is explicitely put in the public domain
 */
`}),t[10]||=b(`h4`,null,`freetype`,-1),E(r,{code:`FREETYPE LICENSES
-----------------

The FreeType  2 font  engine is  copyrighted work  and cannot  be used
legally without  a software  license.  In order  to make  this project
usable to  a vast majority of  developers, we distribute it  under two
mutually exclusive open-source licenses.

This means that *you* must choose  *one* of the two licenses described
below, then obey all its terms and conditions when using FreeType 2 in
any of your projects or products.

  - The FreeType License,  found in the file  \`docs/FTL.TXT\`, which is
    similar to the  original BSD license *with*  an advertising clause
    that forces  you to explicitly  cite the FreeType project  in your
    product's  documentation.  All  details are  in the  license file.
    This license is suited to products which don't use the GNU General
    Public License.

    Note that  this license  is compatible to  the GNU  General Public
    License version 3, but not version 2.

  - The   GNU   General   Public   License   version   2,   found   in
    \`docs/GPLv2.TXT\`  (any  later  version  can  be  used  also),  for
    programs  which  already  use  the  GPL.  Note  that  the  FTL  is
    incompatible with GPLv2 due to its advertisement clause.

The contributed  BDF and PCF  drivers come  with a license  similar to
that  of the  X Window  System.   It is  compatible to  the above  two
licenses (see files \`src/bdf/README\`  and \`src/pcf/README\`).  The same
holds   for   the   source    code   files   \`src/base/fthash.c\`   and
\`include/freetype/internal/fthash.h\`; they were part of the BDF driver
in earlier FreeType versions.

The gzip  module uses the  zlib license (see  \`src/gzip/zlib.h\`) which
too is compatible to the above two licenses.

The   files   \`src/autofit/ft-hb-ft.c\`,   \`src/autofit/ft-hb-decls.h\`,
\`src/autofit/ft-hb-types.h\`,     and    \`src/autofit/hb-script-list.h\`
contain code taken (almost) verbatim  from the HarfBuzz library, which
uses the 'Old MIT' license compatible to the above two licenses.

The  MD5 checksum  support  (only used  for  debugging in  development
builds) is in the public domain.


--- end of LICENSE.TXT ---
`}),E(r,{code:`                    The FreeType Project LICENSE
                    ----------------------------

                            2006-Jan-27

                    Copyright 1996-2002, 2006 by
          David Turner, Robert Wilhelm, and Werner Lemberg



Introduction
============

  The FreeType  Project is distributed in  several archive packages;
  some of them may contain, in addition to the FreeType font engine,
  various tools and  contributions which rely on, or  relate to, the
  FreeType Project.

  This  license applies  to all  files found  in such  packages, and
  which do not  fall under their own explicit  license.  The license
  affects  thus  the  FreeType   font  engine,  the  test  programs,
  documentation and makefiles, at the very least.

  This  license   was  inspired  by  the  BSD,   Artistic,  and  IJG
  (Independent JPEG  Group) licenses, which  all encourage inclusion
  and  use of  free  software in  commercial  and freeware  products
  alike.  As a consequence, its main points are that:

    o We don't promise that this software works. However, we will be
      interested in any kind of bug reports. (\`as is' distribution)

    o You can  use this software for whatever you  want, in parts or
      full form, without having to pay us. (\`royalty-free' usage)

    o You may not pretend that  you wrote this software.  If you use
      it, or  only parts of it,  in a program,  you must acknowledge
      somewhere  in  your  documentation  that  you  have  used  the
      FreeType code. (\`credits')

  We  specifically  permit  and  encourage  the  inclusion  of  this
  software, with  or without modifications,  in commercial products.
  We  disclaim  all warranties  covering  The  FreeType Project  and
  assume no liability related to The FreeType Project.


  Finally,  many  people  asked  us  for  a  preferred  form  for  a
  credit/disclaimer to use in compliance with this license.  We thus
  encourage you to use the following text:

   """
    Portions of this software are copyright © <year> The FreeType
    Project (https://freetype.org).  All rights reserved.
   """

  Please replace <year> with the value from the FreeType version you
  actually use.


Legal Terms
===========

0. Definitions
--------------

  Throughout this license,  the terms \`package', \`FreeType Project',
  and  \`FreeType  archive' refer  to  the  set  of files  originally
  distributed  by the  authors  (David Turner,  Robert Wilhelm,  and
  Werner Lemberg) as the \`FreeType Project', be they named as alpha,
  beta or final release.

  \`You' refers to  the licensee, or person using  the project, where
  \`using' is a generic term including compiling the project's source
  code as  well as linking it  to form a  \`program' or \`executable'.
  This  program is  referred to  as  \`a program  using the  FreeType
  engine'.

  This  license applies  to all  files distributed  in  the original
  FreeType  Project,   including  all  source   code,  binaries  and
  documentation,  unless  otherwise  stated   in  the  file  in  its
  original, unmodified form as  distributed in the original archive.
  If you are  unsure whether or not a particular  file is covered by
  this license, you must contact us to verify this.

  The FreeType  Project is copyright (C) 1996-2000  by David Turner,
  Robert Wilhelm, and Werner Lemberg.  All rights reserved except as
  specified below.

1. No Warranty
--------------

  THE FREETYPE PROJECT  IS PROVIDED \`AS IS' WITHOUT  WARRANTY OF ANY
  KIND, EITHER  EXPRESS OR IMPLIED,  INCLUDING, BUT NOT  LIMITED TO,
  WARRANTIES  OF  MERCHANTABILITY   AND  FITNESS  FOR  A  PARTICULAR
  PURPOSE.  IN NO EVENT WILL ANY OF THE AUTHORS OR COPYRIGHT HOLDERS
  BE LIABLE  FOR ANY DAMAGES CAUSED  BY THE USE OR  THE INABILITY TO
  USE, OF THE FREETYPE PROJECT.

2. Redistribution
-----------------

  This  license  grants  a  worldwide, royalty-free,  perpetual  and
  irrevocable right  and license to use,  execute, perform, compile,
  display,  copy,   create  derivative  works   of,  distribute  and
  sublicense the  FreeType Project (in  both source and  object code
  forms)  and  derivative works  thereof  for  any  purpose; and  to
  authorize others  to exercise  some or all  of the  rights granted
  herein, subject to the following conditions:

    o Redistribution of  source code  must retain this  license file
      (\`FTL.TXT') unaltered; any  additions, deletions or changes to
      the original  files must be clearly  indicated in accompanying
      documentation.   The  copyright   notices  of  the  unaltered,
      original  files must  be  preserved in  all  copies of  source
      files.

    o Redistribution in binary form must provide a  disclaimer  that
      states  that  the software is based in part of the work of the
      FreeType Team,  in  the  distribution  documentation.  We also
      encourage you to put an URL to the FreeType web page  in  your
      documentation, though this isn't mandatory.

  These conditions  apply to any  software derived from or  based on
  the FreeType Project,  not just the unmodified files.   If you use
  our work, you  must acknowledge us.  However, no  fee need be paid
  to us.

3. Advertising
--------------

  Neither the  FreeType authors and  contributors nor you  shall use
  the name of the  other for commercial, advertising, or promotional
  purposes without specific prior written permission.

  We suggest,  but do not require, that  you use one or  more of the
  following phrases to refer  to this software in your documentation
  or advertising  materials: \`FreeType Project',  \`FreeType Engine',
  \`FreeType library', or \`FreeType Distribution'.

  As  you have  not signed  this license,  you are  not  required to
  accept  it.   However,  as  the FreeType  Project  is  copyrighted
  material, only  this license, or  another one contracted  with the
  authors, grants you  the right to use, distribute,  and modify it.
  Therefore,  by  using,  distributing,  or modifying  the  FreeType
  Project, you indicate that you understand and accept all the terms
  of this license.

4. Contacts
-----------

  There are two mailing lists related to FreeType:

    o freetype@nongnu.org

      Discusses general use and applications of FreeType, as well as
      future and  wanted additions to the  library and distribution.
      If  you are looking  for support,  start in  this list  if you
      haven't found anything to help you in the documentation.

    o freetype-devel@nongnu.org

      Discusses bugs,  as well  as engine internals,  design issues,
      specific licenses, porting, etc.

  Our home page can be found at

    https://freetype.org


--- end of FTL.TXT ---
`}),t[11]||=b(`h1`,null,`libbsd`,-1),E(r,{code:`Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/

Files:
 *
Copyright:
 Copyright © 2004-2024 Guillem Jover <guillem@hadrons.org>
License: BSD-3-clause

Files:
 include/bsd/err.h
 include/bsd/stdlib.h
 include/bsd/sys/param.h
 include/bsd/unistd.h
 src/bsd_getopt.c
 src/err.c
 src/fgetln.c
 src/progname.c
Copyright:
 Copyright © 2005, 2008-2012, 2019 Guillem Jover <guillem@hadrons.org>
 Copyright © 2005 Hector Garcia Alvarez
 Copyright © 2005 Aurelien Jarno
 Copyright © 2006 Robert Millan
 Copyright © 2018 Facebook, Inc.
License: BSD-3-clause

Files:
 include/bsd/netinet/ip_icmp.h
 include/bsd/sys/bitstring.h
 include/bsd/sys/queue.h
 include/bsd/sys/time.h
 include/bsd/timeconv.h
 include/bsd/vis.h
 man/bitstring.3bsd
 man/errc.3bsd
 man/explicit_bzero.3bsd
 man/fgetln.3bsd
 man/fgetwln.3bsd
 man/fpurge.3bsd
 man/funopen.3bsd
 man/getbsize.3bsd
 man/heapsort.3bsd
 man/nlist.3bsd
 man/pwcache.3bsd
 man/queue.3bsd
 man/radixsort.3bsd
 man/reallocarray.3bsd
 man/reallocf.3bsd
 man/setmode.3bsd
 man/strmode.3bsd
 man/strnstr.3bsd
 man/strtoi.3bsd
 man/strtou.3bsd
 man/unvis.3bsd
 man/vis.3bsd
 man/wcslcpy.3bsd
 src/getbsize.c
 src/heapsort.c
 src/merge.c
 src/nlist.c
 src/pwcache.c
 src/radixsort.c
 src/setmode.c
 src/strmode.c
 src/strnstr.c
 src/strtoi.c
 src/strtou.c
 src/unvis.c
Copyright:
 Copyright © 1980, 1982, 1986, 1989-1994
     The Regents of the University of California.  All rights reserved.
 Copyright © 1992 Keith Muller.
 Copyright © 2001 Mike Barcroft <mike@FreeBSD.org>
 .
 Some code is derived from software contributed to Berkeley by
 the American National Standards Committee X3, on Information
 Processing Systems.
 .
 Some code is derived from software contributed to Berkeley by
 Peter McIlroy.
 .
 Some code is derived from software contributed to Berkeley by
 Ronnie Kon at Mindcraft Inc., Kevin Lew and Elmer Yglesias.
 .
 Some code is derived from software contributed to Berkeley by
 Dave Borman at Cray Research, Inc.
 .
 Some code is derived from software contributed to Berkeley by
 Paul Vixie.
 .
 Some code is derived from software contributed to Berkeley by
 Chris Torek.
 .
 Copyright © UNIX System Laboratories, Inc.
 All or some portions of this file are derived from material licensed
 to the University of California by American Telephone and Telegraph
 Co. or Unix System Laboratories, Inc. and are reproduced herein with
 the permission of UNIX System Laboratories, Inc.
License: BSD-3-clause-Regents

Files:
 src/vis.c
Copyright:
 Copyright © 1989, 1993
     The Regents of the University of California.  All rights reserved.
 .
 Copyright © 1999, 2005 The NetBSD Foundation, Inc.
 All rights reserved.
License: BSD-3-clause-Regents and BSD-2-clause-NetBSD

Files:
 include/bsd/libutil.h
Copyright:
 Copyright © 1996  Peter Wemm <peter@FreeBSD.org>.
 All rights reserved.
 Copyright © 2002 Networks Associates Technology, Inc.
 All rights reserved.
License: BSD-3-clause-author

Files:
 man/timeradd.3bsd
Copyright:
 Copyright © 2009 Jukka Ruohonen <jruohonen@iki.fi>
 Copyright © 1999 Kelly Yancey <kbyanc@posi.net>
 All rights reserved.
License: BSD-3-clause-John-Birrell
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. Neither the name of the author nor the names of any co-contributors
    may be used to endorse or promote products derived from this software
    without specific prior written permission.
 .
 THIS SOFTWARE IS PROVIDED BY JOHN BIRRELL AND CONTRIBUTORS \`\`AS IS'' AND
 ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 ARE DISCLAIMED.  IN NO EVENT SHALL THE REGENTS OR CONTRIBUTORS BE LIABLE
 FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 SUCH DAMAGE.

Files:
 man/setproctitle.3bsd
Copyright:
 Copyright © 1995 Peter Wemm <peter@FreeBSD.org>
 All rights reserved.
License: BSD-5-clause-Peter-Wemm
 Redistribution and use in source and binary forms, with or without
 modification, is permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice immediately at the beginning of the file, without modification,
    this list of conditions, and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. This work was done expressly for inclusion into FreeBSD.  Other use
    is permitted provided this notation is included.
 4. Absolutely no warranty of function or purpose is made by the author
    Peter Wemm.
 5. Modifications may be freely made to this file providing the above
    conditions are met.

Files:
 include/bsd/stringlist.h
 man/arc4random.3bsd
 man/fmtcheck.3bsd
 man/humanize_number.3bsd
 man/stringlist.3bsd
 man/timeval.3bsd
 src/fmtcheck.c
 src/humanize_number.c
 src/stringlist.c
 src/strtonum.c
Copyright:
 Copyright © 1994, 1997-2000, 2002, 2008, 2010, 2014
     The NetBSD Foundation, Inc.
 Copyright © 2013 John-Mark Gurney <jmg@FreeBSD.org>
 All rights reserved.
 .
 Copyright © 2014 The NetBSD Foundation, Inc.
 All rights reserved.
 .
 Some code was derived from software contributed to The NetBSD Foundation
 by Taylor R. Campbell.
 .
 Some code was contributed to The NetBSD Foundation by Allen Briggs.
 .
 Some code was contributed to The NetBSD Foundation by Luke Mewburn.
 .
 Some code is derived from software contributed to The NetBSD Foundation
 by Jason R. Thorpe of the Numerical Aerospace Simulation Facility,
 NASA Ames Research Center, by Luke Mewburn and by Tomas Svensson.
 .
 Some code is derived from software contributed to The NetBSD Foundation
 by Julio M. Merino Vidal, developed as part of Google's Summer of Code
 2005 program.
 .
 Some code is derived from software contributed to The NetBSD Foundation
 by Christos Zoulas.
 .
 Some code is derived from software contributed to The NetBSD Foundation
 by Jukka Ruohonen.
License: BSD-2-clause-NetBSD

Files:
 include/bsd/sys/endian.h
 man/byteorder.3bsd
 man/closefrom.3bsd
 man/expand_number.3bsd
 man/flopen.3bsd
 man/getpeereid.3bsd
 man/pidfile.3bsd
 src/expand_number.c
 src/pidfile.c
 src/reallocf.c
 src/timeconv.c
Copyright:
 Copyright © 1998, M. Warner Losh <imp@freebsd.org>
 All rights reserved.
 .
 Copyright © 2001 Dima Dorfman.
 All rights reserved.
 .
 Copyright © 2001 FreeBSD Inc.
 All rights reserved.
 .
 Copyright © 2002 Thomas Moestl <tmm@FreeBSD.org>
 All rights reserved.
 .
 Copyright © 2002 Mike Barcroft <mike@FreeBSD.org>
 All rights reserved.
 .
 Copyright © 2005 Pawel Jakub Dawidek <pjd@FreeBSD.org>
 All rights reserved.
 .
 Copyright © 2005 Colin Percival
 All rights reserved.
 .
 Copyright © 2007 Eric Anderson <anderson@FreeBSD.org>
 Copyright © 2007 Pawel Jakub Dawidek <pjd@FreeBSD.org>
 All rights reserved.
 .
 Copyright © 2007 Dag-Erling Coïdan Smørgrav
 All rights reserved.
 .
 Copyright © 2009 Advanced Computing Technologies LLC
 All rights reserved.
 .
 Copyright © 2011 Guillem Jover <guillem@hadrons.org>
License: BSD-2-clause

Files:
 src/flopen.c
Copyright:
 Copyright © 2007-2009 Dag-Erling Coïdan Smørgrav
 All rights reserved.
License: BSD-2-clause-verbatim
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer
    in this position and unchanged.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS \`\`AS IS'' AND
 ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
 FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 SUCH DAMAGE.

Files:
 include/bsd/sys/tree.h
 man/fparseln.3bsd
 man/tree.3bsd
 src/fparseln.c
Copyright:
 Copyright © 1997 Christos Zoulas.
 All rights reserved.
 .
 Copyright © 2002 Niels Provos <provos@citi.umich.edu>
 All rights reserved.
License: BSD-2-clause-author

Files:
 include/bsd/readpassphrase.h
 man/readpassphrase.3bsd
 man/strlcpy.3bsd
 man/strtonum.3bsd
 src/arc4random.c
 src/arc4random_linux.h
 src/arc4random_uniform.c
 src/arc4random_unix.h
 src/arc4random_win.h
 src/closefrom.c
 src/freezero.c
 src/getentropy_aix.c
 src/getentropy_bsd.c
 src/getentropy_hpux.c
 src/getentropy_hurd.c
 src/getentropy_linux.c
 src/getentropy_osx.c
 src/getentropy_solaris.c
 src/getentropy_win.c
 src/readpassphrase.c
 src/reallocarray.c
 src/recallocarray.c
 src/strlcat.c
 src/strlcpy.c
 test/explicit_bzero.c
 test/strtonum.c
Copyright:
 Copyright © 2004 Ted Unangst and Todd Miller
 All rights reserved.
 .
 Copyright © 1996 David Mazieres <dm@uun.org>
 Copyright © 1998, 2000-2002, 2004-2005, 2007, 2010, 2012-2015
     Todd C. Miller <Todd.Miller@courtesan.com>
 Copyright © 2004 Ted Unangst
 Copyright © 2004 Otto Moerbeek <otto@drijf.net>
 Copyright © 2008 Damien Miller <djm@openbsd.org>
 Copyright © 2008, 2010-2011, 2016-2017 Otto Moerbeek <otto@drijf.net>
 Copyright © 2013 Markus Friedl <markus@openbsd.org>
 Copyright © 2014 Bob Beck <beck@obtuse.com>
 Copyright © 2014 Brent Cook <bcook@openbsd.org>
 Copyright © 2014 Pawel Jakub Dawidek <pjd@FreeBSD.org>
 Copyright © 2014 Theo de Raadt <deraadt@openbsd.org>
 Copyright © 2014 Google Inc.
 Copyright © 2015 Michael Felt <aixtools@gmail.com>
 Copyright © 2015, 2022 Guillem Jover <guillem@hadrons.org>
License: ISC
 Permission to use, copy, modify, and distribute this software for any
 purpose with or without fee is hereby granted, provided that the above
 copyright notice and this permission notice appear in all copies.
 .
 THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Files:
 src/inet_net_pton.c
Copyright:
 Copyright © 1996 by Internet Software Consortium.
License: ISC-Original
 Permission to use, copy, modify, and distribute this software for any
 purpose with or without fee is hereby granted, provided that the above
 copyright notice and this permission notice appear in all copies.
 .
 THE SOFTWARE IS PROVIDED "AS IS" AND INTERNET SOFTWARE CONSORTIUM DISCLAIMS
 ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES
 OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL INTERNET SOFTWARE
 CONSORTIUM BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL
 DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR
 PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS
 ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS
 SOFTWARE.

Files:
 src/setproctitle.c
Copyright:
 Copyright © 2010 William Ahern
 Copyright © 2012 Guillem Jover <guillem@hadrons.org>
License: Expat
 Permission is hereby granted, free of charge, to any person obtaining a
 copy of this software and associated documentation files (the
 "Software"), to deal in the Software without restriction, including
 without limitation the rights to use, copy, modify, merge, publish,
 distribute, sublicense, and/or sell copies of the Software, and to permit
 persons to whom the Software is furnished to do so, subject to the
 following conditions:
 .
 The above copyright notice and this permission notice shall be included
 in all copies or substantial portions of the Software.
 .
 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
 OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
 NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
 OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
 USE OR OTHER DEALINGS IN THE SOFTWARE.

Files:
 src/explicit_bzero.c
 src/chacha_private.h
Copyright:
 None
License: public-domain
 Public domain.

Files:
 man/mdX.3bsd
Copyright:
 None
License: Beerware
 "THE BEER-WARE LICENSE" (Revision 42):
 <phk@login.dkuug.dk> wrote this file.  As long as you retain this notice you
 can do whatever you want with this stuff. If we meet some day, and you think
 this stuff is worth it, you can buy me a beer in return.   Poul-Henning Kamp

License: BSD-3-clause-Regents
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. Neither the name of the University nor the names of its contributors
    may be used to endorse or promote products derived from this software
    without specific prior written permission.
 .
 THIS SOFTWARE IS PROVIDED BY THE REGENTS AND CONTRIBUTORS \`\`AS IS'' AND
 ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 ARE DISCLAIMED.  IN NO EVENT SHALL THE REGENTS OR CONTRIBUTORS BE LIABLE
 FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 SUCH DAMAGE.

License: BSD-3-clause-author
 Redistribution and use in source and binary forms, with or without
 modification, is permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. The name of the author may not be used to endorse or promote
    products derived from this software without specific prior written
    permission.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS \`\`AS IS'' AND
 ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
 FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 SUCH DAMAGE.

License: BSD-3-clause
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. The name of the author may not be used to endorse or promote products
    derived from this software without specific prior written permission.
 .
 THIS SOFTWARE IS PROVIDED \`\`AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES,
 INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY
 AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL
 THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
 EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
 PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS;
 OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
 WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR
 OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF
 ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

License: BSD-2-clause-NetBSD
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE NETBSD FOUNDATION, INC. AND CONTRIBUTORS
 \`\`AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED
 TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
 PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE FOUNDATION OR CONTRIBUTORS
 BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 POSSIBILITY OF SUCH DAMAGE.

License: BSD-2-clause-author
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR \`\`AS IS'' AND ANY EXPRESS OR
 IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
 OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
 IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
 INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
 THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

License: BSD-2-clause
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS \`\`AS IS'' AND
 ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
 FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 SUCH DAMAGE.
`}),t[12]||=b(`h4`,null,`libbz2`,-1),E(r,{code:`
--------------------------------------------------------------------------

This program, "bzip2", the associated library "libbzip2", and all
documentation, are copyright (C) 1996-2010 Julian R Seward.  All
rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.

2. The origin of this software must not be misrepresented; you must
   not claim that you wrote the original software.  If you use this
   software in a product, an acknowledgment in the product
   documentation would be appreciated but is not required.

3. Altered source versions must be plainly marked as such, and must
   not be misrepresented as being the original software.

4. The name of the author may not be used to endorse or promote
   products derived from this software without specific prior written
   permission.

THIS SOFTWARE IS PROVIDED BY THE AUTHOR \`\`AS IS'' AND ANY EXPRESS
OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE
GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Julian Seward, jseward@acm.org
bzip2/libbzip2 version 1.1.0 of 6 September 2010

--------------------------------------------------------------------------

`}),t[13]||=b(`h4`,null,`libcrypto1.1`,-1),E(r,{code:`  LICENSE ISSUES
  ==============

  The OpenSSL toolkit stays under a double license, i.e. both the conditions of
  the OpenSSL License and the original SSLeay license apply to the toolkit.
  See below for the actual license texts.

  OpenSSL License
  ---------------

/* ====================================================================
 * Copyright (c) 1998-2019 The OpenSSL Project.  All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 *
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 *
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in
 *    the documentation and/or other materials provided with the
 *    distribution.
 *
 * 3. All advertising materials mentioning features or use of this
 *    software must display the following acknowledgment:
 *    "This product includes software developed by the OpenSSL Project
 *    for use in the OpenSSL Toolkit. (http://www.openssl.org/)"
 *
 * 4. The names "OpenSSL Toolkit" and "OpenSSL Project" must not be used to
 *    endorse or promote products derived from this software without
 *    prior written permission. For written permission, please contact
 *    openssl-core@openssl.org.
 *
 * 5. Products derived from this software may not be called "OpenSSL"
 *    nor may "OpenSSL" appear in their names without prior written
 *    permission of the OpenSSL Project.
 *
 * 6. Redistributions of any form whatsoever must retain the following
 *    acknowledgment:
 *    "This product includes software developed by the OpenSSL Project
 *    for use in the OpenSSL Toolkit (http://www.openssl.org/)"
 *
 * THIS SOFTWARE IS PROVIDED BY THE OpenSSL PROJECT \`\`AS IS'' AND ANY
 * EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
 * PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE OpenSSL PROJECT OR
 * ITS CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 * NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
 * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 * HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT,
 * STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
 * OF THE POSSIBILITY OF SUCH DAMAGE.
 * ====================================================================
 *
 * This product includes cryptographic software written by Eric Young
 * (eay@cryptsoft.com).  This product includes software written by Tim
 * Hudson (tjh@cryptsoft.com).
 *
 */

 Original SSLeay License
 -----------------------

/* Copyright (C) 1995-1998 Eric Young (eay@cryptsoft.com)
 * All rights reserved.
 *
 * This package is an SSL implementation written
 * by Eric Young (eay@cryptsoft.com).
 * The implementation was written so as to conform with Netscapes SSL.
 *
 * This library is free for commercial and non-commercial use as long as
 * the following conditions are aheared to.  The following conditions
 * apply to all code found in this distribution, be it the RC4, RSA,
 * lhash, DES, etc., code; not just the SSL code.  The SSL documentation
 * included with this distribution is covered by the same copyright terms
 * except that the holder is Tim Hudson (tjh@cryptsoft.com).
 *
 * Copyright remains Eric Young's, and as such any Copyright notices in
 * the code are not to be removed.
 * If this package is used in a product, Eric Young should be given attribution
 * as the author of the parts of the library used.
 * This can be in the form of a textual message at program startup or
 * in documentation (online or textual) provided with the package.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. All advertising materials mentioning features or use of this software
 *    must display the following acknowledgement:
 *    "This product includes cryptographic software written by
 *     Eric Young (eay@cryptsoft.com)"
 *    The word 'cryptographic' can be left out if the rouines from the library
 *    being used are not cryptographic related :-).
 * 4. If you include any Windows specific code (or a derivative thereof) from
 *    the apps directory (application code) you must include an acknowledgement:
 *    "This product includes software written by Tim Hudson (tjh@cryptsoft.com)"
 *
 * THIS SOFTWARE IS PROVIDED BY ERIC YOUNG \`\`AS IS'' AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 * OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 * HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 * LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 * OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 * SUCH DAMAGE.
 *
 * The licence and distribution terms for any publically available version or
 * derivative of this code cannot be changed.  i.e. this code cannot simply be
 * copied and put under another distribution licence
 * [including the GNU Public Licence.]
 */
`}),t[14]||=b(`h4`,null,`libexpat`,-1),E(r,{code:`Copyright (c) 1998-2000 Thai Open Source Software Center Ltd and Clark Cooper
Copyright (c) 2001-2025 Expat maintainers

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be included
in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
`}),t[15]||=b(`h4`,null,`libjpeg-turbo`,-1),t[16]||=b(`p`,null,`This software is based in part on the work of the Independent JPEG Group.`,-1),E(r,{code:`libjpeg-turbo Licenses
======================

libjpeg-turbo is covered by two compatible BSD-style open source licenses:

- The IJG (Independent JPEG Group) License, which is listed in
  [README.ijg](README.ijg)

  This license applies to the libjpeg API library and associated programs,
  including any code inherited from libjpeg and any modifications to that
  code.  Note that the libjpeg-turbo SIMD source code bears the
  [zlib License](https://opensource.org/licenses/Zlib), but in the context of
  the overall libjpeg API library, the terms of the zlib License are subsumed
  by the terms of the IJG License.

- The Modified (3-clause) BSD License, which is listed below

  This license applies to the TurboJPEG API library and associated programs, as
  well as the build system.  Note that the TurboJPEG API library wraps the
  libjpeg API library, so in the context of the overall TurboJPEG API library,
  both the terms of the IJG License and the terms of the Modified (3-clause)
  BSD License apply.


Complying with the libjpeg-turbo Licenses
=========================================

This section provides a roll-up of the libjpeg-turbo licensing terms, to the
best of our understanding.  This is not a license in and of itself.  It is
intended solely for clarification.

1.  If you are distributing a modified version of the libjpeg-turbo source,
    then:

    1.  You cannot alter or remove any existing copyright or license notices
        from the source.

        **Origin**
        - Clause 1 of the IJG License
        - Clause 1 of the Modified BSD License
        - Clauses 1 and 3 of the zlib License

    2.  You must add your own copyright notice to the header of each source
        file you modified, so others can tell that you modified that file.  (If
        there is not an existing copyright header in that file, then you can
        simply add a notice stating that you modified the file.)

        **Origin**
        - Clause 1 of the IJG License
        - Clause 2 of the zlib License

    3.  You must include the IJG README file, and you must not alter any of the
        copyright or license text in that file.

        **Origin**
        - Clause 1 of the IJG License

2.  If you are distributing only libjpeg-turbo binaries without the source, or
    if you are distributing an application that statically links with
    libjpeg-turbo, then:

    1.  Your product documentation must include a message stating:

        This software is based in part on the work of the Independent JPEG
        Group.

        **Origin**
        - Clause 2 of the IJG license

    2.  If your binary distribution includes or uses the TurboJPEG API, then
        your product documentation must include the text of the Modified BSD
        License (see below.)

        **Origin**
        - Clause 2 of the Modified BSD License

3.  You cannot use the name of the IJG or The libjpeg-turbo Project or the
    contributors thereof in advertising, publicity, etc.

    **Origin**
    - IJG License
    - Clause 3 of the Modified BSD License

4.  The IJG and The libjpeg-turbo Project do not warrant libjpeg-turbo to be
    free of defects, nor do we accept any liability for undesirable
    consequences resulting from your use of the software.

    **Origin**
    - IJG License
    - Modified BSD License
    - zlib License


The Modified (3-clause) BSD License
===================================

Copyright (C)2009-2025 D. R. Commander.  All Rights Reserved.<br>
Copyright (C)2015 Viktor Szathmáry.  All Rights Reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

- Redistributions of source code must retain the above copyright notice,
  this list of conditions and the following disclaimer.
- Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.
- Neither the name of the libjpeg-turbo Project nor the names of its
  contributors may be used to endorse or promote products derived from this
  software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS",
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT HOLDERS OR CONTRIBUTORS BE
LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
POSSIBILITY OF SUCH DAMAGE.


Why Two Licenses?
=================

The zlib License could have been used instead of the Modified (3-clause) BSD
License, and since the IJG License effectively subsumes the distribution
conditions of the zlib License, this would have effectively placed
libjpeg-turbo binary distributions under the IJG License.  However, the IJG
License specifically refers to the Independent JPEG Group and does not extend
attribution and endorsement protections to other entities.  Thus, it was
desirable to choose a license that granted us the same protections for new code
that were granted to the IJG for code derived from their software.
`}),E(r,{code:`In plain English:

1. We don't promise that this software works.  (But if you find any bugs,
   please let us know!)
2. You can use this software for whatever you want.  You don't have to pay us.
3. You may not pretend that you wrote this software.  If you use it in a
   program, you must acknowledge somewhere in your documentation that
   you've used the IJG code.

In legalese:

The authors make NO WARRANTY or representation, either express or implied,
with respect to this software, its quality, accuracy, merchantability, or
fitness for a particular purpose.  This software is provided "AS IS", and you,
its user, assume the entire risk as to its quality and accuracy.

This software is copyright (C) 1991-2020, Thomas G. Lane, Guido Vollbeding.
All Rights Reserved except as specified below.

Permission is hereby granted to use, copy, modify, and distribute this
software (or portions thereof) for any purpose, without fee, subject to these
conditions:
(1) If any part of the source code for this software is distributed, then this
README file must be included, with this copyright and no-warranty notice
unaltered; and any additions, deletions, or changes to the original files
must be clearly indicated in accompanying documentation.
(2) If only executable code is distributed, then the accompanying
documentation must state that "this software is based in part on the work of
the Independent JPEG Group".
(3) Permission for use of this software is granted only if the user accepts
full responsibility for any undesirable consequences; the authors accept
NO LIABILITY for damages of any kind.

These conditions apply to any software derived from or based on the IJG code,
not just to the unmodified library.  If you use our work, you ought to
acknowledge us.

Permission is NOT granted for the use of any IJG author's name or company name
in advertising or publicity relating to this software or products derived from
it.  This software may be referred to only as "the Independent JPEG Group's
software".

We specifically permit and encourage the use of this software as the basis of
commercial products, provided that all warranty or liability claims are
assumed by the product vendor.
`}),t[17]||=b(`h4`,null,`libmd`,-1),E(r,{code:`Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/

Files:
 *
Copyright:
 Copyright © 2009, 2011, 2016 Guillem Jover <guillem@hadrons.org>
License: BSD-3-clause
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. The name of the author may not be used to endorse or promote products
    derived from this software without specific prior written permission.
 .
 THIS SOFTWARE IS PROVIDED \`\`AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES,
 INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY
 AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL
 THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
 EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
 PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS;
 OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
 WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR
 OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF
 ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Files:
 include/sha2.h
 src/sha2.c
Copyright:
 Copyright © 2000-2001, Aaron D. Gifford
 All rights reserved.
License: BSD-3-clause-Aaron-D-Gifford
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. Neither the name of the copyright holder nor the names of contributors
    may be used to endorse or promote products derived from this software
    without specific prior written permission.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTOR(S) \`\`AS IS'' AND
 ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTOR(S) BE LIABLE
 FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 SUCH DAMAGE.

Files:
 include/rmd160.h
 src/rmd160.c
Copyright:
 Copyright © 2001 Markus Friedl.  All rights reserved.
License: BSD-2-clause
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR \`\`AS IS'' AND ANY EXPRESS OR
 IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
 OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
 IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
 INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
 THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Files:
 src/md2.c
Copyright:
 Copyright (c) 2001 The NetBSD Foundation, Inc.
 All rights reserved.
 .
 This code is derived from software contributed to The NetBSD Foundation
 by Andrew Brown.
License: BSD-2-clause-NetBSD
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE NETBSD FOUNDATION, INC. AND CONTRIBUTORS
 \`\`AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED
 TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
 PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE FOUNDATION OR CONTRIBUTORS
 BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 POSSIBILITY OF SUCH DAMAGE.

Files:
 man/rmd160.3
 man/sha1.3
 man/sha2.3
Copyright:
 Copyright © 1997, 2003, 2004 Todd C. Miller <Todd.Miller@courtesan.com>
License: ISC
 Permission to use, copy, modify, and distribute this software for any
 purpose with or without fee is hereby granted, provided that the above
 copyright notice and this permission notice appear in all copies.
 .
 THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Files:
 man/mdX.3
 src/helper.c
Copyright:
 Poul-Henning Kamp <phk@login.dkuug.dk>
License: Beerware
 "THE BEER-WARE LICENSE" (Revision 42):
 <phk@login.dkuug.dk> wrote this file.  As long as you retain this notice you
 can do whatever you want with this stuff. If we meet some day, and you think
 this stuff is worth it, you can buy me a beer in return.   Poul-Henning Kamp

Files:
 include/md4.h
 src/md4.c
Copyright:
 Colin Plumb
 Todd C. Miller
License: public-domain-md4
 This code implements the MD4 message-digest algorithm.
 The algorithm is due to Ron Rivest.  This code was
 written by Colin Plumb in 1993, no copyright is claimed.
 This code is in the public domain; do with it what you wish.
 Todd C. Miller modified the MD5 code to do MD4 based on RFC 1186.

Files:
 include/md5.h
 src/md5.c
Copyright:
 Colin Plumb
License: public-domain-md5
 This code implements the MD5 message-digest algorithm.
 The algorithm is due to Ron Rivest.  This code was
 written by Colin Plumb in 1993, no copyright is claimed.
 This code is in the public domain; do with it what you wish.

Files:
 include/sha1.h
 src/sha1.c
Copyright:
 Steve Reid <steve@edmweb.com>
License: public-domain-sha1
 100% Public Domain
`}),t[18]||=b(`h4`,null,`libpng`,-1),E(r,{code:`COPYRIGHT NOTICE, DISCLAIMER, and LICENSE
=========================================

PNG Reference Library License version 2
---------------------------------------

 * Copyright (c) 1995-2025 The PNG Reference Library Authors.
 * Copyright (c) 2018-2025 Cosmin Truta.
 * Copyright (c) 2000-2002, 2004, 2006-2018 Glenn Randers-Pehrson.
 * Copyright (c) 1996-1997 Andreas Dilger.
 * Copyright (c) 1995-1996 Guy Eric Schalnat, Group 42, Inc.

The software is supplied "as is", without warranty of any kind,
express or implied, including, without limitation, the warranties
of merchantability, fitness for a particular purpose, title, and
non-infringement.  In no event shall the Copyright owners, or
anyone distributing the software, be liable for any damages or
other liability, whether in contract, tort or otherwise, arising
from, out of, or in connection with the software, or the use or
other dealings in the software, even if advised of the possibility
of such damage.

Permission is hereby granted to use, copy, modify, and distribute
this software, or portions hereof, for any purpose, without fee,
subject to the following restrictions:

 1. The origin of this software must not be misrepresented; you
    must not claim that you wrote the original software.  If you
    use this software in a product, an acknowledgment in the product
    documentation would be appreciated, but is not required.

 2. Altered source versions must be plainly marked as such, and must
    not be misrepresented as being the original software.

 3. This Copyright notice may not be removed or altered from any
    source or altered source distribution.


PNG Reference Library License version 1 (for libpng 0.5 through 1.6.35)
-----------------------------------------------------------------------

libpng versions 1.0.7, July 1, 2000, through 1.6.35, July 15, 2018 are
Copyright (c) 2000-2002, 2004, 2006-2018 Glenn Randers-Pehrson, are
derived from libpng-1.0.6, and are distributed according to the same
disclaimer and license as libpng-1.0.6 with the following individuals
added to the list of Contributing Authors:

    Simon-Pierre Cadieux
    Eric S. Raymond
    Mans Rullgard
    Cosmin Truta
    Gilles Vollant
    James Yu
    Mandar Sahastrabuddhe
    Google Inc.
    Vadim Barkov

and with the following additions to the disclaimer:

    There is no warranty against interference with your enjoyment of
    the library or against infringement.  There is no warranty that our
    efforts or the library will fulfill any of your particular purposes
    or needs.  This library is provided with all faults, and the entire
    risk of satisfactory quality, performance, accuracy, and effort is
    with the user.

Some files in the "contrib" directory and some configure-generated
files that are distributed with libpng have other copyright owners, and
are released under other open source licenses.

libpng versions 0.97, January 1998, through 1.0.6, March 20, 2000, are
Copyright (c) 1998-2000 Glenn Randers-Pehrson, are derived from
libpng-0.96, and are distributed according to the same disclaimer and
license as libpng-0.96, with the following individuals added to the
list of Contributing Authors:

    Tom Lane
    Glenn Randers-Pehrson
    Willem van Schaik

libpng versions 0.89, June 1996, through 0.96, May 1997, are
Copyright (c) 1996-1997 Andreas Dilger, are derived from libpng-0.88,
and are distributed according to the same disclaimer and license as
libpng-0.88, with the following individuals added to the list of
Contributing Authors:

    John Bowler
    Kevin Bracey
    Sam Bushell
    Magnus Holmgren
    Greg Roelofs
    Tom Tanner

Some files in the "scripts" directory have other copyright owners,
but are released under this license.

libpng versions 0.5, May 1995, through 0.88, January 1996, are
Copyright (c) 1995-1996 Guy Eric Schalnat, Group 42, Inc.

For the purposes of this copyright and license, "Contributing Authors"
is defined as the following set of individuals:

    Andreas Dilger
    Dave Martindale
    Guy Eric Schalnat
    Paul Schmidt
    Tim Wegner

The PNG Reference Library is supplied "AS IS".  The Contributing
Authors and Group 42, Inc. disclaim all warranties, expressed or
implied, including, without limitation, the warranties of
merchantability and of fitness for any purpose.  The Contributing
Authors and Group 42, Inc. assume no liability for direct, indirect,
incidental, special, exemplary, or consequential damages, which may
result from the use of the PNG Reference Library, even if advised of
the possibility of such damage.

Permission is hereby granted to use, copy, modify, and distribute this
source code, or portions hereof, for any purpose, without fee, subject
to the following restrictions:

 1. The origin of this source code must not be misrepresented.

 2. Altered versions must be plainly marked as such and must not
    be misrepresented as being the original source.

 3. This Copyright notice may not be removed or altered from any
    source or altered source distribution.

The Contributing Authors and Group 42, Inc. specifically permit,
without fee, and encourage the use of this source code as a component
to supporting the PNG file format in commercial products.  If you use
this source code in a product, acknowledgment is not required but would
be appreciated.
`}),t[19]||=b(`h4`,null,`libssl1.1`,-1),t[20]||=b(`p`,null,[w(`This product includes software developed by the OpenSSL Project for use in the OpenSSL Toolkit (`),b(`a`,{href:`http://www.openssl.org/`,target:`_blank`,rel:`noopener noreferrer`},`http://www.openssl.org/`),w(`)`)],-1),E(r,{code:`  LICENSE ISSUES
  ==============

  The OpenSSL toolkit stays under a double license, i.e. both the conditions of
  the OpenSSL License and the original SSLeay license apply to the toolkit.
  See below for the actual license texts.

  OpenSSL License
  ---------------

/* ====================================================================
 * Copyright (c) 1998-2019 The OpenSSL Project.  All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 *
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 *
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in
 *    the documentation and/or other materials provided with the
 *    distribution.
 *
 * 3. All advertising materials mentioning features or use of this
 *    software must display the following acknowledgment:
 *    "This product includes software developed by the OpenSSL Project
 *    for use in the OpenSSL Toolkit. (http://www.openssl.org/)"
 *
 * 4. The names "OpenSSL Toolkit" and "OpenSSL Project" must not be used to
 *    endorse or promote products derived from this software without
 *    prior written permission. For written permission, please contact
 *    openssl-core@openssl.org.
 *
 * 5. Products derived from this software may not be called "OpenSSL"
 *    nor may "OpenSSL" appear in their names without prior written
 *    permission of the OpenSSL Project.
 *
 * 6. Redistributions of any form whatsoever must retain the following
 *    acknowledgment:
 *    "This product includes software developed by the OpenSSL Project
 *    for use in the OpenSSL Toolkit (http://www.openssl.org/)"
 *
 * THIS SOFTWARE IS PROVIDED BY THE OpenSSL PROJECT \`\`AS IS'' AND ANY
 * EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
 * PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE OpenSSL PROJECT OR
 * ITS CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 * NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
 * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 * HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT,
 * STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
 * OF THE POSSIBILITY OF SUCH DAMAGE.
 * ====================================================================
 *
 * This product includes cryptographic software written by Eric Young
 * (eay@cryptsoft.com).  This product includes software written by Tim
 * Hudson (tjh@cryptsoft.com).
 *
 */

 Original SSLeay License
 -----------------------

/* Copyright (C) 1995-1998 Eric Young (eay@cryptsoft.com)
 * All rights reserved.
 *
 * This package is an SSL implementation written
 * by Eric Young (eay@cryptsoft.com).
 * The implementation was written so as to conform with Netscapes SSL.
 *
 * This library is free for commercial and non-commercial use as long as
 * the following conditions are aheared to.  The following conditions
 * apply to all code found in this distribution, be it the RC4, RSA,
 * lhash, DES, etc., code; not just the SSL code.  The SSL documentation
 * included with this distribution is covered by the same copyright terms
 * except that the holder is Tim Hudson (tjh@cryptsoft.com).
 *
 * Copyright remains Eric Young's, and as such any Copyright notices in
 * the code are not to be removed.
 * If this package is used in a product, Eric Young should be given attribution
 * as the author of the parts of the library used.
 * This can be in the form of a textual message at program startup or
 * in documentation (online or textual) provided with the package.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. All advertising materials mentioning features or use of this software
 *    must display the following acknowledgement:
 *    "This product includes cryptographic software written by
 *     Eric Young (eay@cryptsoft.com)"
 *    The word 'cryptographic' can be left out if the rouines from the library
 *    being used are not cryptographic related :-).
 * 4. If you include any Windows specific code (or a derivative thereof) from
 *    the apps directory (application code) you must include an acknowledgement:
 *    "This product includes software written by Tim Hudson (tjh@cryptsoft.com)"
 *
 * THIS SOFTWARE IS PROVIDED BY ERIC YOUNG \`\`AS IS'' AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 * OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 * HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 * LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 * OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 * SUCH DAMAGE.
 *
 * The licence and distribution terms for any publically available version or
 * derivative of this code cannot be changed.  i.e. this code cannot simply be
 * copied and put under another distribution licence
 * [including the GNU Public Licence.]
 */
`}),t[21]||=b(`h4`,null,`libuuid`,-1),E(r,{code:`                    GNU GENERAL PUBLIC LICENSE
                       Version 2, June 1991

 Copyright (C) 1989, 1991 Free Software Foundation, Inc.,
 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The licenses for most software are designed to take away your
freedom to share and change it.  By contrast, the GNU General Public
License is intended to guarantee your freedom to share and change free
software--to make sure the software is free for all its users.  This
General Public License applies to most of the Free Software
Foundation's software and to any other program whose authors commit to
using it.  (Some other Free Software Foundation software is covered by
the GNU Lesser General Public License instead.)  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
this service if you wish), that you receive source code or can get it
if you want it, that you can change the software or use pieces of it
in new free programs; and that you know you can do these things.

  To protect your rights, we need to make restrictions that forbid
anyone to deny you these rights or to ask you to surrender the rights.
These restrictions translate to certain responsibilities for you if you
distribute copies of the software, or if you modify it.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must give the recipients all the rights that
you have.  You must make sure that they, too, receive or can get the
source code.  And you must show them these terms so they know their
rights.

  We protect your rights with two steps: (1) copyright the software, and
(2) offer you this license which gives you legal permission to copy,
distribute and/or modify the software.

  Also, for each author's protection and ours, we want to make certain
that everyone understands that there is no warranty for this free
software.  If the software is modified by someone else and passed on, we
want its recipients to know that what they have is not the original, so
that any problems introduced by others will not reflect on the original
authors' reputations.

  Finally, any free program is threatened constantly by software
patents.  We wish to avoid the danger that redistributors of a free
program will individually obtain patent licenses, in effect making the
program proprietary.  To prevent this, we have made it clear that any
patent must be licensed for everyone's free use or not licensed at all.

  The precise terms and conditions for copying, distribution and
modification follow.

                    GNU GENERAL PUBLIC LICENSE
   TERMS AND CONDITIONS FOR COPYING, DISTRIBUTION AND MODIFICATION

  0. This License applies to any program or other work which contains
a notice placed by the copyright holder saying it may be distributed
under the terms of this General Public License.  The "Program", below,
refers to any such program or work, and a "work based on the Program"
means either the Program or any derivative work under copyright law:
that is to say, a work containing the Program or a portion of it,
either verbatim or with modifications and/or translated into another
language.  (Hereinafter, translation is included without limitation in
the term "modification".)  Each licensee is addressed as "you".

Activities other than copying, distribution and modification are not
covered by this License; they are outside its scope.  The act of
running the Program is not restricted, and the output from the Program
is covered only if its contents constitute a work based on the
Program (independent of having been made by running the Program).
Whether that is true depends on what the Program does.

  1. You may copy and distribute verbatim copies of the Program's
source code as you receive it, in any medium, provided that you
conspicuously and appropriately publish on each copy an appropriate
copyright notice and disclaimer of warranty; keep intact all the
notices that refer to this License and to the absence of any warranty;
and give any other recipients of the Program a copy of this License
along with the Program.

You may charge a fee for the physical act of transferring a copy, and
you may at your option offer warranty protection in exchange for a fee.

  2. You may modify your copy or copies of the Program or any portion
of it, thus forming a work based on the Program, and copy and
distribute such modifications or work under the terms of Section 1
above, provided that you also meet all of these conditions:

    a) You must cause the modified files to carry prominent notices
    stating that you changed the files and the date of any change.

    b) You must cause any work that you distribute or publish, that in
    whole or in part contains or is derived from the Program or any
    part thereof, to be licensed as a whole at no charge to all third
    parties under the terms of this License.

    c) If the modified program normally reads commands interactively
    when run, you must cause it, when started running for such
    interactive use in the most ordinary way, to print or display an
    announcement including an appropriate copyright notice and a
    notice that there is no warranty (or else, saying that you provide
    a warranty) and that users may redistribute the program under
    these conditions, and telling the user how to view a copy of this
    License.  (Exception: if the Program itself is interactive but
    does not normally print such an announcement, your work based on
    the Program is not required to print an announcement.)

These requirements apply to the modified work as a whole.  If
identifiable sections of that work are not derived from the Program,
and can be reasonably considered independent and separate works in
themselves, then this License, and its terms, do not apply to those
sections when you distribute them as separate works.  But when you
distribute the same sections as part of a whole which is a work based
on the Program, the distribution of the whole must be on the terms of
this License, whose permissions for other licensees extend to the
entire whole, and thus to each and every part regardless of who wrote it.

Thus, it is not the intent of this section to claim rights or contest
your rights to work written entirely by you; rather, the intent is to
exercise the right to control the distribution of derivative or
collective works based on the Program.

In addition, mere aggregation of another work not based on the Program
with the Program (or with a work based on the Program) on a volume of
a storage or distribution medium does not bring the other work under
the scope of this License.

  3. You may copy and distribute the Program (or a work based on it,
under Section 2) in object code or executable form under the terms of
Sections 1 and 2 above provided that you also do one of the following:

    a) Accompany it with the complete corresponding machine-readable
    source code, which must be distributed under the terms of Sections
    1 and 2 above on a medium customarily used for software interchange; or,

    b) Accompany it with a written offer, valid for at least three
    years, to give any third party, for a charge no more than your
    cost of physically performing source distribution, a complete
    machine-readable copy of the corresponding source code, to be
    distributed under the terms of Sections 1 and 2 above on a medium
    customarily used for software interchange; or,

    c) Accompany it with the information you received as to the offer
    to distribute corresponding source code.  (This alternative is
    allowed only for noncommercial distribution and only if you
    received the program in object code or executable form with such
    an offer, in accord with Subsection b above.)

The source code for a work means the preferred form of the work for
making modifications to it.  For an executable work, complete source
code means all the source code for all modules it contains, plus any
associated interface definition files, plus the scripts used to
control compilation and installation of the executable.  However, as a
special exception, the source code distributed need not include
anything that is normally distributed (in either source or binary
form) with the major components (compiler, kernel, and so on) of the
operating system on which the executable runs, unless that component
itself accompanies the executable.

If distribution of executable or object code is made by offering
access to copy from a designated place, then offering equivalent
access to copy the source code from the same place counts as
distribution of the source code, even though third parties are not
compelled to copy the source along with the object code.

  4. You may not copy, modify, sublicense, or distribute the Program
except as expressly provided under this License.  Any attempt
otherwise to copy, modify, sublicense or distribute the Program is
void, and will automatically terminate your rights under this License.
However, parties who have received copies, or rights, from you under
this License will not have their licenses terminated so long as such
parties remain in full compliance.

  5. You are not required to accept this License, since you have not
signed it.  However, nothing else grants you permission to modify or
distribute the Program or its derivative works.  These actions are
prohibited by law if you do not accept this License.  Therefore, by
modifying or distributing the Program (or any work based on the
Program), you indicate your acceptance of this License to do so, and
all its terms and conditions for copying, distributing or modifying
the Program or works based on it.

  6. Each time you redistribute the Program (or any work based on the
Program), the recipient automatically receives a license from the
original licensor to copy, distribute or modify the Program subject to
these terms and conditions.  You may not impose any further
restrictions on the recipients' exercise of the rights granted herein.
You are not responsible for enforcing compliance by third parties to
this License.

  7. If, as a consequence of a court judgment or allegation of patent
infringement or for any other reason (not limited to patent issues),
conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot
distribute so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you
may not distribute the Program at all.  For example, if a patent
license would not permit royalty-free redistribution of the Program by
all those who receive copies directly or indirectly through you, then
the only way you could satisfy both it and this License would be to
refrain entirely from distribution of the Program.

If any portion of this section is held invalid or unenforceable under
any particular circumstance, the balance of the section is intended to
apply and the section as a whole is intended to apply in other
circumstances.

It is not the purpose of this section to induce you to infringe any
patents or other property right claims or to contest validity of any
such claims; this section has the sole purpose of protecting the
integrity of the free software distribution system, which is
implemented by public license practices.  Many people have made
generous contributions to the wide range of software distributed
through that system in reliance on consistent application of that
system; it is up to the author/donor to decide if he or she is willing
to distribute software through any other system and a licensee cannot
impose that choice.

This section is intended to make thoroughly clear what is believed to
be a consequence of the rest of this License.

  8. If the distribution and/or use of the Program is restricted in
certain countries either by patents or by copyrighted interfaces, the
original copyright holder who places the Program under this License
may add an explicit geographical distribution limitation excluding
those countries, so that distribution is permitted only in or among
countries not thus excluded.  In such case, this License incorporates
the limitation as if written in the body of this License.

  9. The Free Software Foundation may publish revised and/or new versions
of the General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

Each version is given a distinguishing version number.  If the Program
specifies a version number of this License which applies to it and "any
later version", you have the option of following the terms and conditions
either of that version or of any later version published by the Free
Software Foundation.  If the Program does not specify a version number of
this License, you may choose any version ever published by the Free Software
Foundation.

  10. If you wish to incorporate parts of the Program into other free
programs whose distribution conditions are different, write to the author
to ask for permission.  For software which is copyrighted by the Free
Software Foundation, write to the Free Software Foundation; we sometimes
make exceptions for this.  Our decision will be guided by the two goals
of preserving the free status of all derivatives of our free software and
of promoting the sharing and reuse of software generally.

                            NO WARRANTY

  11. BECAUSE THE PROGRAM IS LICENSED FREE OF CHARGE, THERE IS NO WARRANTY
FOR THE PROGRAM, TO THE EXTENT PERMITTED BY APPLICABLE LAW.  EXCEPT WHEN
OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS AND/OR OTHER PARTIES
PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED
OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.  THE ENTIRE RISK AS
TO THE QUALITY AND PERFORMANCE OF THE PROGRAM IS WITH YOU.  SHOULD THE
PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF ALL NECESSARY SERVICING,
REPAIR OR CORRECTION.

  12. IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MAY MODIFY AND/OR
REDISTRIBUTE THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES,
INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING
OUT OF THE USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED
TO LOSS OF DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY
YOU OR THIRD PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER
PROGRAMS), EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE
POSSIBILITY OF SUCH DAMAGES.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
convey the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software; you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation; either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License along
    with this program; if not, write to the Free Software Foundation, Inc.,
    51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.

Also add information on how to contact you by electronic and paper mail.

If the program is interactive, make it output a short notice like this
when it starts in an interactive mode:

    Gnomovision version 69, Copyright (C) year name of author
    Gnomovision comes with ABSOLUTELY NO WARRANTY; for details type \`show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type \`show c' for details.

The hypothetical commands \`show w' and \`show c' should show the appropriate
parts of the General Public License.  Of course, the commands you use may
be called something other than \`show w' and \`show c'; they could even be
mouse-clicks or menu items--whatever suits your program.

You should also get your employer (if you work as a programmer) or your
school, if any, to sign a "copyright disclaimer" for the program, if
necessary.  Here is a sample; alter the names:

  Yoyodyne, Inc., hereby disclaims all copyright interest in the program
  \`Gnomovision' (which makes passes at compilers) written by James Hacker.

  <signature of Ty Coon>, 1 April 1989
  Ty Coon, President of Vice

This General Public License does not permit incorporating your program into
proprietary programs.  If your program is a subroutine library, you may
consider it more useful to permit linking proprietary applications with the
library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.
`}),t[22]||=b(`h4`,null,`libwebp`,-1),E(r,{code:`                    GNU GENERAL PUBLIC LICENSE
                       Version 2, June 1991

 Copyright (C) 1989, 1991 Free Software Foundation, Inc.,
 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The licenses for most software are designed to take away your
freedom to share and change it.  By contrast, the GNU General Public
License is intended to guarantee your freedom to share and change free
software--to make sure the software is free for all its users.  This
General Public License applies to most of the Free Software
Foundation's software and to any other program whose authors commit to
using it.  (Some other Free Software Foundation software is covered by
the GNU Lesser General Public License instead.)  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
this service if you wish), that you receive source code or can get it
if you want it, that you can change the software or use pieces of it
in new free programs; and that you know you can do these things.

  To protect your rights, we need to make restrictions that forbid
anyone to deny you these rights or to ask you to surrender the rights.
These restrictions translate to certain responsibilities for you if you
distribute copies of the software, or if you modify it.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must give the recipients all the rights that
you have.  You must make sure that they, too, receive or can get the
source code.  And you must show them these terms so they know their
rights.

  We protect your rights with two steps: (1) copyright the software, and
(2) offer you this license which gives you legal permission to copy,
distribute and/or modify the software.

  Also, for each author's protection and ours, we want to make certain
that everyone understands that there is no warranty for this free
software.  If the software is modified by someone else and passed on, we
want its recipients to know that what they have is not the original, so
that any problems introduced by others will not reflect on the original
authors' reputations.

  Finally, any free program is threatened constantly by software
patents.  We wish to avoid the danger that redistributors of a free
program will individually obtain patent licenses, in effect making the
program proprietary.  To prevent this, we have made it clear that any
patent must be licensed for everyone's free use or not licensed at all.

  The precise terms and conditions for copying, distribution and
modification follow.

                    GNU GENERAL PUBLIC LICENSE
   TERMS AND CONDITIONS FOR COPYING, DISTRIBUTION AND MODIFICATION

  0. This License applies to any program or other work which contains
a notice placed by the copyright holder saying it may be distributed
under the terms of this General Public License.  The "Program", below,
refers to any such program or work, and a "work based on the Program"
means either the Program or any derivative work under copyright law:
that is to say, a work containing the Program or a portion of it,
either verbatim or with modifications and/or translated into another
language.  (Hereinafter, translation is included without limitation in
the term "modification".)  Each licensee is addressed as "you".

Activities other than copying, distribution and modification are not
covered by this License; they are outside its scope.  The act of
running the Program is not restricted, and the output from the Program
is covered only if its contents constitute a work based on the
Program (independent of having been made by running the Program).
Whether that is true depends on what the Program does.

  1. You may copy and distribute verbatim copies of the Program's
source code as you receive it, in any medium, provided that you
conspicuously and appropriately publish on each copy an appropriate
copyright notice and disclaimer of warranty; keep intact all the
notices that refer to this License and to the absence of any warranty;
and give any other recipients of the Program a copy of this License
along with the Program.

You may charge a fee for the physical act of transferring a copy, and
you may at your option offer warranty protection in exchange for a fee.

  2. You may modify your copy or copies of the Program or any portion
of it, thus forming a work based on the Program, and copy and
distribute such modifications or work under the terms of Section 1
above, provided that you also meet all of these conditions:

    a) You must cause the modified files to carry prominent notices
    stating that you changed the files and the date of any change.

    b) You must cause any work that you distribute or publish, that in
    whole or in part contains or is derived from the Program or any
    part thereof, to be licensed as a whole at no charge to all third
    parties under the terms of this License.

    c) If the modified program normally reads commands interactively
    when run, you must cause it, when started running for such
    interactive use in the most ordinary way, to print or display an
    announcement including an appropriate copyright notice and a
    notice that there is no warranty (or else, saying that you provide
    a warranty) and that users may redistribute the program under
    these conditions, and telling the user how to view a copy of this
    License.  (Exception: if the Program itself is interactive but
    does not normally print such an announcement, your work based on
    the Program is not required to print an announcement.)

These requirements apply to the modified work as a whole.  If
identifiable sections of that work are not derived from the Program,
and can be reasonably considered independent and separate works in
themselves, then this License, and its terms, do not apply to those
sections when you distribute them as separate works.  But when you
distribute the same sections as part of a whole which is a work based
on the Program, the distribution of the whole must be on the terms of
this License, whose permissions for other licensees extend to the
entire whole, and thus to each and every part regardless of who wrote it.

Thus, it is not the intent of this section to claim rights or contest
your rights to work written entirely by you; rather, the intent is to
exercise the right to control the distribution of derivative or
collective works based on the Program.

In addition, mere aggregation of another work not based on the Program
with the Program (or with a work based on the Program) on a volume of
a storage or distribution medium does not bring the other work under
the scope of this License.

  3. You may copy and distribute the Program (or a work based on it,
under Section 2) in object code or executable form under the terms of
Sections 1 and 2 above provided that you also do one of the following:

    a) Accompany it with the complete corresponding machine-readable
    source code, which must be distributed under the terms of Sections
    1 and 2 above on a medium customarily used for software interchange; or,

    b) Accompany it with a written offer, valid for at least three
    years, to give any third party, for a charge no more than your
    cost of physically performing source distribution, a complete
    machine-readable copy of the corresponding source code, to be
    distributed under the terms of Sections 1 and 2 above on a medium
    customarily used for software interchange; or,

    c) Accompany it with the information you received as to the offer
    to distribute corresponding source code.  (This alternative is
    allowed only for noncommercial distribution and only if you
    received the program in object code or executable form with such
    an offer, in accord with Subsection b above.)

The source code for a work means the preferred form of the work for
making modifications to it.  For an executable work, complete source
code means all the source code for all modules it contains, plus any
associated interface definition files, plus the scripts used to
control compilation and installation of the executable.  However, as a
special exception, the source code distributed need not include
anything that is normally distributed (in either source or binary
form) with the major components (compiler, kernel, and so on) of the
operating system on which the executable runs, unless that component
itself accompanies the executable.

If distribution of executable or object code is made by offering
access to copy from a designated place, then offering equivalent
access to copy the source code from the same place counts as
distribution of the source code, even though third parties are not
compelled to copy the source along with the object code.

  4. You may not copy, modify, sublicense, or distribute the Program
except as expressly provided under this License.  Any attempt
otherwise to copy, modify, sublicense or distribute the Program is
void, and will automatically terminate your rights under this License.
However, parties who have received copies, or rights, from you under
this License will not have their licenses terminated so long as such
parties remain in full compliance.

  5. You are not required to accept this License, since you have not
signed it.  However, nothing else grants you permission to modify or
distribute the Program or its derivative works.  These actions are
prohibited by law if you do not accept this License.  Therefore, by
modifying or distributing the Program (or any work based on the
Program), you indicate your acceptance of this License to do so, and
all its terms and conditions for copying, distributing or modifying
the Program or works based on it.

  6. Each time you redistribute the Program (or any work based on the
Program), the recipient automatically receives a license from the
original licensor to copy, distribute or modify the Program subject to
these terms and conditions.  You may not impose any further
restrictions on the recipients' exercise of the rights granted herein.
You are not responsible for enforcing compliance by third parties to
this License.

  7. If, as a consequence of a court judgment or allegation of patent
infringement or for any other reason (not limited to patent issues),
conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot
distribute so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you
may not distribute the Program at all.  For example, if a patent
license would not permit royalty-free redistribution of the Program by
all those who receive copies directly or indirectly through you, then
the only way you could satisfy both it and this License would be to
refrain entirely from distribution of the Program.

If any portion of this section is held invalid or unenforceable under
any particular circumstance, the balance of the section is intended to
apply and the section as a whole is intended to apply in other
circumstances.

It is not the purpose of this section to induce you to infringe any
patents or other property right claims or to contest validity of any
such claims; this section has the sole purpose of protecting the
integrity of the free software distribution system, which is
implemented by public license practices.  Many people have made
generous contributions to the wide range of software distributed
through that system in reliance on consistent application of that
system; it is up to the author/donor to decide if he or she is willing
to distribute software through any other system and a licensee cannot
impose that choice.

This section is intended to make thoroughly clear what is believed to
be a consequence of the rest of this License.

  8. If the distribution and/or use of the Program is restricted in
certain countries either by patents or by copyrighted interfaces, the
original copyright holder who places the Program under this License
may add an explicit geographical distribution limitation excluding
those countries, so that distribution is permitted only in or among
countries not thus excluded.  In such case, this License incorporates
the limitation as if written in the body of this License.

  9. The Free Software Foundation may publish revised and/or new versions
of the General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

Each version is given a distinguishing version number.  If the Program
specifies a version number of this License which applies to it and "any
later version", you have the option of following the terms and conditions
either of that version or of any later version published by the Free
Software Foundation.  If the Program does not specify a version number of
this License, you may choose any version ever published by the Free Software
Foundation.

  10. If you wish to incorporate parts of the Program into other free
programs whose distribution conditions are different, write to the author
to ask for permission.  For software which is copyrighted by the Free
Software Foundation, write to the Free Software Foundation; we sometimes
make exceptions for this.  Our decision will be guided by the two goals
of preserving the free status of all derivatives of our free software and
of promoting the sharing and reuse of software generally.

                            NO WARRANTY

  11. BECAUSE THE PROGRAM IS LICENSED FREE OF CHARGE, THERE IS NO WARRANTY
FOR THE PROGRAM, TO THE EXTENT PERMITTED BY APPLICABLE LAW.  EXCEPT WHEN
OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS AND/OR OTHER PARTIES
PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED
OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.  THE ENTIRE RISK AS
TO THE QUALITY AND PERFORMANCE OF THE PROGRAM IS WITH YOU.  SHOULD THE
PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF ALL NECESSARY SERVICING,
REPAIR OR CORRECTION.

  12. IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MAY MODIFY AND/OR
REDISTRIBUTE THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES,
INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING
OUT OF THE USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED
TO LOSS OF DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY
YOU OR THIRD PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER
PROGRAMS), EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE
POSSIBILITY OF SUCH DAMAGES.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
convey the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software; you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation; either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License along
    with this program; if not, write to the Free Software Foundation, Inc.,
    51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.

Also add information on how to contact you by electronic and paper mail.

If the program is interactive, make it output a short notice like this
when it starts in an interactive mode:

    Gnomovision version 69, Copyright (C) year name of author
    Gnomovision comes with ABSOLUTELY NO WARRANTY; for details type \`show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type \`show c' for details.

The hypothetical commands \`show w' and \`show c' should show the appropriate
parts of the General Public License.  Of course, the commands you use may
be called something other than \`show w' and \`show c'; they could even be
mouse-clicks or menu items--whatever suits your program.

You should also get your employer (if you work as a programmer) or your
school, if any, to sign a "copyright disclaimer" for the program, if
necessary.  Here is a sample; alter the names:

  Yoyodyne, Inc., hereby disclaims all copyright interest in the program
  \`Gnomovision' (which makes passes at compilers) written by James Hacker.

  <signature of Ty Coon>, 1 April 1989
  Ty Coon, President of Vice

This General Public License does not permit incorporating your program into
proprietary programs.  If your program is a subroutine library, you may
consider it more useful to permit linking proprietary applications with the
library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.
`}),t[23]||=b(`h4`,null,`libx11`,-1),E(r,{code:`The following is the 'standard copyright' agreed upon by most contributors,
and is currently the canonical license preferred by the X.Org Foundation.
This is a slight variant of the common MIT license form published by the
Open Source Initiative at http://www.opensource.org/licenses/mit-license.php

Copyright holders of new code should use this license statement where
possible, and insert their name to this list.  Please sort by surname
for people, and by the full name for other entities (e.g.  Juliusz
Chroboczek sorts before Intel Corporation sorts before Daniel Stone).

See each individual source file or directory for the license that applies
to that file.

Copyright (C) 2003-2006,2008 Jamey Sharp, Josh Triplett
Copyright © 2009 Red Hat, Inc.
Copyright (c) 1990-1992, 1999, 2000, 2004, 2009, 2010, 2015, 2017, Oracle and/or its affiliates.

Permission is hereby granted, free of charge, to any person obtaining a
copy of this software and associated documentation files (the "Software"),
to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice (including the next
paragraph) shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL
THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
DEALINGS IN THE SOFTWARE.

 ----------------------------------------------------------------------

The following licenses are 'legacy' - usually MIT/X11 licenses with the name
of the copyright holder(s) in the license statement:

Copyright 1984-1994, 1998 The Open Group

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation.

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
OPEN GROUP BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN
AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of The Open Group shall not be
used in advertising or otherwise to promote the sale, use or other dealings
in this Software without prior written authorization from The Open Group.

X Window System is a trademark of The Open Group.

		----------------------------------------

Copyright 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1994, 1996 X Consortium
Copyright 2000 The XFree86 Project, Inc.

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be included
in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE X CONSORTIUM BE LIABLE FOR ANY CLAIM, DAMAGES OR
OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of the X Consortium shall
not be used in advertising or otherwise to promote the sale, use or
other dealings in this Software without prior written authorization
from the X Consortium.

Copyright 1985, 1986, 1987, 1988, 1989, 1990, 1991 by
Digital Equipment Corporation

Portions Copyright 1990, 1991 by Tektronix, Inc.

Permission to use, copy, modify and distribute this documentation for
any purpose and without fee is hereby granted, provided that the above
copyright notice appears in all copies and that both that copyright notice
and this permission notice appear in all copies, and that the names of
Digital and Tektronix not be used in in advertising or publicity pertaining
to this documentation without specific, written prior permission.
Digital and Tektronix makes no representations about the suitability
of this documentation for any purpose.
It is provided \`\`as is'' without express or implied warranty.

		----------------------------------------

Copyright (c) 1999-2000  Free Software Foundation, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
FREE SOFTWARE FOUNDATION BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR
IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of the Free Software Foundation
shall not be used in advertising or otherwise to promote the sale, use or
other dealings in this Software without prior written authorization from the
Free Software Foundation.

		----------------------------------------

Code and supporting documentation (c) Copyright 1990 1991 Tektronix, Inc.
	All Rights Reserved

This file is a component of an X Window System-specific implementation
of Xcms based on the TekColor Color Management System.  TekColor is a
trademark of Tektronix, Inc.  The term "TekHVC" designates a particular
color space that is the subject of U.S. Patent No. 4,985,853 (equivalent
foreign patents pending).  Permission is hereby granted to use, copy,
modify, sell, and otherwise distribute this software and its
documentation for any purpose and without fee, provided that:

1. This copyright, permission, and disclaimer notice is reproduced in
   all copies of this software and any modification thereof and in
   supporting documentation;
2. Any color-handling application which displays TekHVC color
   cooordinates identifies these as TekHVC color coordinates in any
   interface that displays these coordinates and in any associated
   documentation;
3. The term "TekHVC" is always used, and is only used, in association
   with the mathematical derivations of the TekHVC Color Space,
   including those provided in this file and any equivalent pathways and
   mathematical derivations, regardless of digital (e.g., floating point
   or integer) representation.

Tektronix makes no representation about the suitability of this software
for any purpose.  It is provided "as is" and with all faults.

TEKTRONIX DISCLAIMS ALL WARRANTIES APPLICABLE TO THIS SOFTWARE,
INCLUDING THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A
PARTICULAR PURPOSE.  IN NO EVENT SHALL TEKTRONIX BE LIABLE FOR ANY
SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER
RESULTING FROM LOSS OF USE, DATA, OR PROFITS, WHETHER IN AN ACTION OF
CONTRACT, NEGLIGENCE, OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN
CONNECTION WITH THE USE OR THE PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

(c) Copyright 1995 FUJITSU LIMITED
This is source code modified by FUJITSU LIMITED under the Joint
Development Agreement for the CDE/Motif PST.

		----------------------------------------

Copyright 1992 by Oki Technosystems Laboratory, Inc.
Copyright 1992 by Fuji Xerox Co., Ltd.

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of Oki Technosystems
Laboratory and Fuji Xerox not be used in advertising or publicity
pertaining to distribution of the software without specific, written
prior permission.
Oki Technosystems Laboratory and Fuji Xerox make no representations
about the suitability of this software for any purpose.  It is provided
"as is" without express or implied warranty.

OKI TECHNOSYSTEMS LABORATORY AND FUJI XEROX DISCLAIM ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL OKI TECHNOSYSTEMS
LABORATORY AND FUJI XEROX BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE
OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1990, 1991, 1992, 1993, 1994 by FUJITSU LIMITED

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of FUJITSU LIMITED
not be used in advertising or publicity pertaining to distribution
of the software without specific, written prior permission.
FUJITSU LIMITED makes no representations about the suitability of
this software for any purpose.
It is provided "as is" without express or implied warranty.

FUJITSU LIMITED DISCLAIM ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL FUJITSU LIMITED BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF
USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1990, 1991 by OMRON Corporation

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name OMRON not be used in
advertising or publicity pertaining to distribution of the software without
specific, written prior permission.  OMRON makes no representations
about the suitability of this software for any purpose.  It is provided
"as is" without express or implied warranty.

OMRON DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL OMRON BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE,
DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTUOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1985, 1986, 1987, 1988, 1989, 1990, 1991 by
Digital Equipment Corporation

Portions Copyright 1990, 1991 by Tektronix, Inc

Rewritten for X.org by Chris Lee <clee@freedesktop.org>

Permission to use, copy, modify, distribute, and sell this documentation
for any purpose and without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.
Chris Lee makes no representations about the suitability for any purpose
of the information in this document.  It is provided \\\`\\\`as-is'' without
express or implied warranty.

		----------------------------------------

Copyright 1993 by Digital Equipment Corporation, Maynard, Massachusetts,
Copyright 1994 by FUJITSU LIMITED
Copyright 1994 by Sony Corporation

                        All Rights Reserved

Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the names of Digital, FUJITSU
LIMITED and Sony Corporation not be used in advertising or publicity
pertaining to distribution of the software without specific, written
prior permission.

DIGITAL, FUJITSU LIMITED AND SONY CORPORATION DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL DIGITAL, FUJITSU LIMITED
AND SONY CORPORATION BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF
USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------


Copyright 1991 by the Open Software Foundation

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of Open Software Foundation
not be used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.  Open Software
Foundation makes no representations about the suitability of this
software for any purpose.  It is provided "as is" without express or
implied warranty.

OPEN SOFTWARE FOUNDATION DISCLAIMS ALL WARRANTIES WITH REGARD TO
THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS, IN NO EVENT SHALL OPEN SOFTWARE FOUNDATIONN BE
LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1990, 1991, 1992,1993, 1994 by FUJITSU LIMITED
Copyright 1993, 1994                  by Sony Corporation

Permission to use, copy, modify, distribute, and sell this software and
its documentation for any purpose is hereby granted without fee, provided
that the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of FUJITSU LIMITED and Sony Corporation
not be used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.  FUJITSU LIMITED and
Sony Corporation makes no representations about the suitability of this
software for any purpose.  It is provided "as is" without express or
implied warranty.

FUJITSU LIMITED AND SONY CORPORATION DISCLAIMS ALL WARRANTIES WITH REGARD
TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS, IN NO EVENT SHALL FUJITSU LIMITED OR SONY CORPORATION BE LIABLE
FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER
RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT,
NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE
USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright (c) 1993, 1995 by Silicon Graphics Computer Systems, Inc.

Permission to use, copy, modify, and distribute this
software and its documentation for any purpose and without
fee is hereby granted, provided that the above copyright
notice appear in all copies and that both that copyright
notice and this permission notice appear in supporting
documentation, and that the name of Silicon Graphics not be
used in advertising or publicity pertaining to distribution
of the software without specific prior written permission.
Silicon Graphics makes no representation about the suitability
of this software for any purpose. It is provided "as is"
without any express or implied warranty.

SILICON GRAPHICS DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS
SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS FOR A PARTICULAR PURPOSE. IN NO EVENT SHALL SILICON
GRAPHICS BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL
DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE,
DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION  WITH
THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1991, 1992, 1993, 1994 by FUJITSU LIMITED
Copyright 1993 by Digital Equipment Corporation

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the name of FUJITSU LIMITED and
Digital Equipment Corporation not be used in advertising or publicity
pertaining to distribution of the software without specific, written
prior permission.  FUJITSU LIMITED and Digital Equipment Corporation
makes no representations about the suitability of this software for
any purpose.  It is provided "as is" without express or implied
warranty.

FUJITSU LIMITED AND DIGITAL EQUIPMENT CORPORATION DISCLAIM ALL
WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING ALL IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL
FUJITSU LIMITED AND DIGITAL EQUIPMENT CORPORATION BE LIABLE FOR
ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER
IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

		----------------------------------------

Copyright 1992, 1993 by FUJITSU LIMITED
Copyright 1993 by Fujitsu Open Systems Solutions, Inc.
Copyright 1994 by Sony Corporation

Permission to use, copy, modify, distribute and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of FUJITSU LIMITED,
Fujitsu Open Systems Solutions, Inc. and Sony Corporation  not be
used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.
FUJITSU LIMITED, Fujitsu Open Systems Solutions, Inc. and
Sony Corporation make no representations about the suitability of
this software for any purpose.  It is provided "as is" without
express or implied warranty.

FUJITSU LIMITED, FUJITSU OPEN SYSTEMS SOLUTIONS, INC. AND SONY
CORPORATION DISCLAIM ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS,
IN NO EVENT SHALL FUJITSU OPEN SYSTEMS SOLUTIONS, INC., FUJITSU LIMITED
AND SONY CORPORATION BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE
OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1987, 1988, 1990, 1993 by Digital Equipment Corporation,
Maynard, Massachusetts,

                        All Rights Reserved

Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the name of Digital not be
used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.

DIGITAL DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING
ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL
DIGITAL BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR
ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS
SOFTWARE.

		----------------------------------------

Copyright 1993 by SunSoft, Inc.
Copyright 1999-2000 by Bruno Haible

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the names of SunSoft, Inc. and
Bruno Haible not be used in advertising or publicity pertaining to
distribution of the software without specific, written prior
permission.  SunSoft, Inc. and Bruno Haible make no representations
about the suitability of this software for any purpose.  It is
provided "as is" without express or implied warranty.

SunSoft Inc. AND Bruno Haible DISCLAIM ALL WARRANTIES WITH REGARD
TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS, IN NO EVENT SHALL SunSoft, Inc. OR Bruno Haible BE LIABLE
FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT
OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1991 by the Open Software Foundation
Copyright 1993 by the TOSHIBA Corp.

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the names of Open Software Foundation and TOSHIBA
not be used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.  Open Software
Foundation and TOSHIBA make no representations about the suitability of this
software for any purpose.  It is provided "as is" without express or
implied warranty.

OPEN SOFTWARE FOUNDATION AND TOSHIBA DISCLAIM ALL WARRANTIES WITH REGARD TO
THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS, IN NO EVENT SHALL OPEN SOFTWARE FOUNDATIONN OR TOSHIBA BE
LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1988 by Wyse Technology, Inc., San Jose, Ca.,

                        All Rights Reserved

Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the name Wyse not be
used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.

WYSE DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING
ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL
DIGITAL BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR
ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS
SOFTWARE.

		----------------------------------------


Copyright 1991 by the Open Software Foundation
Copyright 1993, 1994 by the Sony Corporation

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the names of Open Software Foundation and
Sony Corporation not be used in advertising or publicity pertaining to
distribution of the software without specific, written prior permission.
Open Software Foundation and Sony Corporation make no
representations about the suitability of this software for any purpose.
It is provided "as is" without express or implied warranty.

OPEN SOFTWARE FOUNDATION AND SONY CORPORATION DISCLAIM ALL
WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING ALL IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL OPEN
SOFTWARE FOUNDATIONN OR SONY CORPORATION BE LIABLE FOR ANY SPECIAL,
INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1992, 1993 by FUJITSU LIMITED
Copyright 1993 by Fujitsu Open Systems Solutions, Inc.

Permission to use, copy, modify, distribute and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of FUJITSU LIMITED and
Fujitsu Open Systems Solutions, Inc. not be used in advertising or
publicity pertaining to distribution of the software without specific,
written prior permission.
FUJITSU LIMITED and Fujitsu Open Systems Solutions, Inc. makes no
representations about the suitability of this software for any purpose.
It is provided "as is" without express or implied warranty.

FUJITSU LIMITED AND FUJITSU OPEN SYSTEMS SOLUTIONS, INC. DISCLAIMS ALL
WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES
OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL FUJITSU OPEN SYSTEMS
SOLUTIONS, INC. AND FUJITSU LIMITED BE LIABLE FOR ANY SPECIAL, INDIRECT
OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF
USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE
OF THIS SOFTWARE.

		----------------------------------------

Copyright 1993, 1994 by Sony Corporation

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of Sony Corporation
not be used in advertising or publicity pertaining to distribution
of the software without specific, written prior permission.
Sony Corporation makes no representations about the suitability of
this software for any purpose. It is provided "as is" without
express or implied warranty.

SONY CORPORATION DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL SONY CORPORATION BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF
USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1986, 1998  The Open Group
Copyright (c) 2000  The XFree86 Project, Inc.

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation.

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
X CONSORTIUM OR THE XFREE86 PROJECT BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Except as contained in this notice, the name of the X Consortium or of the
XFree86 Project shall not be used in advertising or otherwise to promote the
sale, use or other dealings in this Software without prior written
authorization from the X Consortium and the XFree86 Project.

		----------------------------------------

Copyright 1990, 1991 by OMRON Corporation, NTT Software Corporation,
                     and Nippon Telegraph and Telephone Corporation
Copyright 1991 by the Open Software Foundation
Copyright 1993 by the FUJITSU LIMITED

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the names of OMRON, NTT Software, NTT, and
Open Software Foundation not be used in advertising or publicity
pertaining to distribution of the software without specific,
written prior permission. OMRON, NTT Software, NTT, and Open Software
Foundation make no representations about the suitability of this
software for any purpose.  It is provided "as is" without express or
implied warranty.

OMRON, NTT SOFTWARE, NTT, AND OPEN SOFTWARE FOUNDATION
DISCLAIM ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING
ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT
SHALL OMRON, NTT SOFTWARE, NTT, OR OPEN SOFTWARE FOUNDATION BE
LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 1988 by Wyse Technology, Inc., San Jose, Ca,
Copyright 1987 by Digital Equipment Corporation, Maynard, Massachusetts,

                        All Rights Reserved

Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the name Digital not be
used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.

DIGITAL AND WYSE DISCLAIM ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL DIGITAL OR WYSE BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF
USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------


Copyright 1991, 1992 by Fuji Xerox Co., Ltd.
Copyright 1992, 1993, 1994 by FUJITSU LIMITED

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of Fuji Xerox,
FUJITSU LIMITED not be used in advertising or publicity pertaining
to distribution of the software without specific, written prior
permission. Fuji Xerox, FUJITSU LIMITED make no representations
about the suitability of this software for any purpose.
It is provided "as is" without express or implied warranty.

FUJI XEROX, FUJITSU LIMITED DISCLAIM ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL FUJI XEROX,
FUJITSU LIMITED BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL
DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA
OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 2006 Josh Triplett

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be included
in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE X CONSORTIUM BE LIABLE FOR ANY CLAIM, DAMAGES OR
OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.

		----------------------------------------

(c) Copyright 1996 by Sebastien Marineau and Holger Veit
			<marineau@genie.uottawa.ca>
                     <Holger.Veit@gmd.de>

Permission is hereby granted, free of charge, to any person obtaining a
copy of this software and associated documentation files (the "Software"),
to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL
HOLGER VEIT  BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF
OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Except as contained in this notice, the name of Sebastien Marineau or Holger Veit
shall not be used in advertising or otherwise to promote the sale, use or other
dealings in this Software without prior written authorization from Holger Veit or
Sebastien Marineau.

		----------------------------------------

Copyright 1990, 1991 by OMRON Corporation, NTT Software Corporation,
                     and Nippon Telegraph and Telephone Corporation
Copyright 1991 by the Open Software Foundation
Copyright 1993 by the TOSHIBA Corp.
Copyright 1993, 1994 by Sony Corporation
Copyright 1993, 1994 by the FUJITSU LIMITED

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the names of OMRON, NTT Software, NTT, Open
Software Foundation, and Sony Corporation not be used in advertising
or publicity pertaining to distribution of the software without specific,
written prior permission. OMRON, NTT Software, NTT, Open Software
Foundation, and Sony Corporation  make no representations about the
suitability of this software for any purpose.  It is provided "as is"
without express or implied warranty.

OMRON, NTT SOFTWARE, NTT, OPEN SOFTWARE FOUNDATION, AND SONY
CORPORATION DISCLAIM ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING
ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT
SHALL OMRON, NTT SOFTWARE, NTT, OPEN SOFTWARE FOUNDATION, OR SONY
CORPORATION BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR
ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER
IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT
OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright 2000 by Bruno Haible

Permission to use, copy, modify, distribute, and sell this software
and its documentation for any purpose is hereby granted without fee,
provided that the above copyright notice appear in all copies and
that both that copyright notice and this permission notice appear
in supporting documentation, and that the name of Bruno Haible not
be used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.  Bruno Haible
makes no representations about the suitability of this software for
any purpose.  It is provided "as is" without express or implied
warranty.

Bruno Haible DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN
NO EVENT SHALL Bruno Haible BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE
OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright © 2003 Keith Packard

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of Keith Packard not be used in
advertising or publicity pertaining to distribution of the software without
specific, written prior permission.  Keith Packard makes no
representations about the suitability of this software for any purpose.  It
is provided "as is" without express or implied warranty.

KEITH PACKARD DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL KEITH PACKARD BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE,
DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright (c) 2007-2009, Troy D. Hanson
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS
IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED
TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A
PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER
OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

		----------------------------------------

Copyright 1992, 1993 by TOSHIBA Corp.

Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted, provided
that the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of TOSHIBA not be used in advertising
or publicity pertaining to distribution of the software without specific,
written prior permission. TOSHIBA make no representations about the
suitability of this software for any purpose.  It is provided "as is"
without express or implied warranty.

TOSHIBA DISCLAIM ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING
ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL
TOSHIBA BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR
ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS
SOFTWARE.


		----------------------------------------

Copyright IBM Corporation 1993

All Rights Reserved

License to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the name of IBM not be
used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.

IBM DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING
ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS, AND
NONINFRINGEMENT OF THIRD PARTY RIGHTS, IN NO EVENT SHALL
IBM BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR
ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS
SOFTWARE.

		----------------------------------------

Copyright 1990, 1991 by OMRON Corporation, NTT Software Corporation,
                     and Nippon Telegraph and Telephone Corporation

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the names of OMRON, NTT Software, and NTT
not be used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission. OMRON, NTT Software,
and NTT make no representations about the suitability of this
software for any purpose.  It is provided "as is" without express or
implied warranty.

OMRON, NTT SOFTWARE, AND NTT, DISCLAIM ALL WARRANTIES WITH REGARD
TO THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS, IN NO EVENT SHALL OMRON, NTT SOFTWARE, OR NTT, BE
LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

		----------------------------------------

Copyright (c) 2008 Otto Moerbeek <otto@drijf.net>

Permission to use, copy, modify, and distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

`}),t[24]||=b(`h4`,null,`libxau`,-1),E(r,{code:`Copyright 1988, 1993, 1994, 1998  The Open Group

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation.

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
OPEN GROUP BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN
AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of The Open Group shall not be
used in advertising or otherwise to promote the sale, use or other dealings
in this Software without prior written authorization from The Open Group.
`}),t[25]||=b(`h4`,null,`libxcb`,-1),E(r,{code:`Copyright (C) 2001-2006 Bart Massey, Jamey Sharp, and Josh Triplett.
All Rights Reserved.

Permission is hereby granted, free of charge, to any person
obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the
Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall
be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS
BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the names of the authors
or their institutions shall not be used in advertising or
otherwise to promote the sale, use or other dealings in this
Software without prior written authorization from the
authors.
`}),t[26]||=b(`h4`,null,`libxdmcp`,-1),E(r,{code:`Copyright 1989, 1998  The Open Group

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation.

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
OPEN GROUP BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN
AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of The Open Group shall not be
used in advertising or otherwise to promote the sale, use or other dealings
in this Software without prior written authorization from The Open Group.

Author:  Keith Packard, MIT X Consortium

`}),t[27]||=b(`h4`,null,`libxext`,-1),E(r,{code:`Copyright 1986, 1987, 1988, 1989, 1994, 1998  The Open Group

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation.

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL THE
OPEN GROUP BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN
AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of The Open Group shall not be
used in advertising or otherwise to promote the sale, use or other dealings
in this Software without prior written authorization from The Open Group.

Copyright (c) 1996 Digital Equipment Corporation, Maynard, Massachusetts.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software.

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL
DIGITAL EQUIPMENT CORPORATION BE LIABLE FOR ANY CLAIM, DAMAGES, INCLUDING,
BUT NOT LIMITED TO CONSEQUENTIAL OR INCIDENTAL DAMAGES, OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR
IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of Digital Equipment Corporation
shall not be used in advertising or otherwise to promote the sale, use or other
dealings in this Software without prior written authorization from Digital
Equipment Corporation.

Copyright (c) 1997 by Silicon Graphics Computer Systems, Inc.
Permission to use, copy, modify, and distribute this
software and its documentation for any purpose and without
fee is hereby granted, provided that the above copyright
notice appear in all copies and that both that copyright
notice and this permission notice appear in supporting
documentation, and that the name of Silicon Graphics not be
used in advertising or publicity pertaining to distribution
of the software without specific prior written permission.
Silicon Graphics makes no representation about the suitability
of this software for any purpose. It is provided "as is"
without any express or implied warranty.
SILICON GRAPHICS DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS
SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS FOR A PARTICULAR PURPOSE. IN NO EVENT SHALL SILICON
GRAPHICS BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL
DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE,
DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION  WITH
THE USE OR PERFORMANCE OF THIS SOFTWARE.

Copyright 1992 Network Computing Devices

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of NCD. not be used in advertising or
publicity pertaining to distribution of the software without specific,
written prior permission.  NCD. makes no representations about the
suitability of this software for any purpose.  It is provided "as is"
without express or implied warranty.

NCD. DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING ALL
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL NCD.
BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION
OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN
CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

Copyright 1991,1993 by Digital Equipment Corporation, Maynard, Massachusetts,
and Olivetti Research Limited, Cambridge, England.

                        All Rights Reserved

Permission to use, copy, modify, and distribute this software and its
documentation for any purpose and without fee is hereby granted,
provided that the above copyright notice appear in all copies and that
both that copyright notice and this permission notice appear in
supporting documentation, and that the names of Digital or Olivetti
not be used in advertising or publicity pertaining to distribution of the
software without specific, written prior permission.

DIGITAL AND OLIVETTI DISCLAIM ALL WARRANTIES WITH REGARD TO THIS
SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS, IN NO EVENT SHALL THEY BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF
USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

Copyright 1986, 1987, 1988 by Hewlett-Packard Corporation

Permission to use, copy, modify, and distribute this
software and its documentation for any purpose and without
fee is hereby granted, provided that the above copyright
notice appear in all copies and that both that copyright
notice and this permission notice appear in supporting
documentation, and that the name of Hewlett-Packard not be used in
advertising or publicity pertaining to distribution of the
software without specific, written prior permission.

Hewlett-Packard makes no representations about the
suitability of this software for any purpose.  It is provided
"as is" without express or implied warranty.

This software is not subject to any license of the American
Telephone and Telegraph Company or of the Regents of the
University of California.

Copyright (c) 1994, 1995  Hewlett-Packard Company

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be included
in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL HEWLETT-PACKARD COMPANY BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR
THE USE OR OTHER DEALINGS IN THE SOFTWARE.

Except as contained in this notice, the name of the Hewlett-Packard
Company shall not be used in advertising or otherwise to promote the
sale, use or other dealings in this Software without prior written
authorization from the Hewlett-Packard Company.

Copyright Digital Equipment Corporation, 1996

Permission to use, copy, modify, distribute, and sell this
documentation for any purpose is hereby granted without fee,
provided that the above copyright notice and this permission
notice appear in all copies.  Digital Equipment Corporation
makes no representations about the suitability for any purpose
of the information in this document.  This documentation is
provided \`\`as is'' without express or implied warranty.

Copyright (c) 1999, 2005, 2006, 2013, 2015, Oracle and/or its affiliates.
Copyright © 2007-2008 Peter Hutterer

Permission is hereby granted, free of charge, to any person obtaining a
copy of this software and associated documentation files (the "Software"),
to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice (including the next
paragraph) shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL
THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
DEALINGS IN THE SOFTWARE.

Copyright (c) 1989 X Consortium, Inc. and Digital Equipment Corporation.
Copyright (c) 1992 X Consortium, Inc. and Intergraph Corporation.
Copyright (c) 1993 X Consortium, Inc. and Silicon Graphics, Inc.
Copyright (c) 1994, 1995 X Consortium, Inc. and Hewlett-Packard Company.

Permission to use, copy, modify, and distribute this documentation for
any purpose and without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.
Digital Equipment Corporation, Intergraph Corporation, Silicon
Graphics, Hewlett-Packard, and the X Consortium make no
representations about the suitability for any purpose of the
information in this document.  This documentation is provided \`\`as is''
without express or implied warranty.

Copyright (c) 2008 Otto Moerbeek <otto@drijf.net>

Permission to use, copy, modify, and distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

`}),t[28]||=b(`h4`,null,`libxrender`,-1),E(r,{code:`
Copyright © 2001,2003 Keith Packard

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of Keith Packard not be used in
advertising or publicity pertaining to distribution of the software without
specific, written prior permission.  Keith Packard makes no
representations about the suitability of this software for any purpose.  It
is provided "as is" without express or implied warranty.

KEITH PACKARD DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE,
INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO
EVENT SHALL KEITH PACKARD BE LIABLE FOR ANY SPECIAL, INDIRECT OR
CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE,
DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.

Copyright © 2000 SuSE, Inc.

Permission to use, copy, modify, distribute, and sell this software and its
documentation for any purpose is hereby granted without fee, provided that
the above copyright notice appear in all copies and that both that
copyright notice and this permission notice appear in supporting
documentation, and that the name of SuSE not be used in advertising or
publicity pertaining to distribution of the software without specific,
written prior permission.  SuSE makes no representations about the
suitability of this software for any purpose.  It is provided "as is"
without express or implied warranty.

SuSE DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE, INCLUDING ALL
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS, IN NO EVENT SHALL SuSE
BE LIABLE FOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION
OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN
CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

`}),t[29]||=b(`h4`,null,`musl`,-1),E(r,{code:`musl as a whole is licensed under the following standard MIT license:

----------------------------------------------------------------------
Copyright © 2005-2020 Rich Felker, et al.

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
----------------------------------------------------------------------

Authors/contributors include:

A. Wilcox
Ada Worcester
Alex Dowad
Alex Suykov
Alexander Monakov
Andre McCurdy
Andrew Kelley
Anthony G. Basile
Aric Belsito
Arvid Picciani
Bartosz Brachaczek
Benjamin Peterson
Bobby Bingham
Boris Brezillon
Brent Cook
Chris Spiegel
Clément Vasseur
Daniel Micay
Daniel Sabogal
Daurnimator
David Carlier
David Edelsohn
Denys Vlasenko
Dmitry Ivanov
Dmitry V. Levin
Drew DeVault
Emil Renner Berthing
Fangrui Song
Felix Fietkau
Felix Janda
Gianluca Anzolin
Hauke Mehrtens
He X
Hiltjo Posthuma
Isaac Dunham
Jaydeep Patil
Jens Gustedt
Jeremy Huntwork
Jo-Philipp Wich
Joakim Sindholt
John Spencer
Julien Ramseier
Justin Cormack
Kaarle Ritvanen
Khem Raj
Kylie McClain
Leah Neukirchen
Luca Barbato
Luka Perkov
Lynn Ochs
M Farkas-Dyck (Strake)
Mahesh Bodapati
Markus Wichmann
Masanori Ogino
Michael Clark
Michael Forney
Mikhail Kremnyov
Natanael Copa
Nicholas J. Kain
orc
Pascal Cuoq
Patrick Oppenlander
Petr Hosek
Petr Skocik
Pierre Carrier
Reini Urban
Rich Felker
Richard Pennington
Ryan Fairfax
Samuel Holland
Segev Finer
Shiz
sin
Solar Designer
Stefan Kristiansson
Stefan O'Rear
Szabolcs Nagy
Timo Teräs
Trutz Behn
Will Dietz
William Haddon
William Pitcock

Portions of this software are derived from third-party works licensed
under terms compatible with the above MIT license:

The TRE regular expression implementation (src/regex/reg* and
src/regex/tre*) is Copyright © 2001-2008 Ville Laurikari and licensed
under a 2-clause BSD license (license text in the source files). The
included version has been heavily modified by Rich Felker in 2012, in
the interests of size, simplicity, and namespace cleanliness.

Much of the math library code (src/math/* and src/complex/*) is
Copyright © 1993,2004 Sun Microsystems or
Copyright © 2003-2011 David Schultz or
Copyright © 2003-2009 Steven G. Kargl or
Copyright © 2003-2009 Bruce D. Evans or
Copyright © 2008 Stephen L. Moshier or
Copyright © 2017-2018 Arm Limited
and labelled as such in comments in the individual source files. All
have been licensed under extremely permissive terms.

The ARM memcpy code (src/string/arm/memcpy.S) is Copyright © 2008
The Android Open Source Project and is licensed under a two-clause BSD
license. It was taken from Bionic libc, used on Android.

The AArch64 memcpy and memset code (src/string/aarch64/*) are
Copyright © 1999-2019, Arm Limited.

The implementation of DES for crypt (src/crypt/crypt_des.c) is
Copyright © 1994 David Burren. It is licensed under a BSD license.

The implementation of blowfish crypt (src/crypt/crypt_blowfish.c) was
originally written by Solar Designer and placed into the public
domain. The code also comes with a fallback permissive license for use
in jurisdictions that may not recognize the public domain.

The smoothsort implementation (src/stdlib/qsort.c) is Copyright © 2011
Lynn Ochs and is licensed under an MIT-style license.

The x86_64 port was written by Nicholas J. Kain and is licensed under
the standard MIT terms.

The mips and microblaze ports were originally written by Richard
Pennington for use in the ellcc project. The original code was adapted
by Rich Felker for build system and code conventions during upstream
integration. It is licensed under the standard MIT terms.

The mips64 port was contributed by Imagination Technologies and is
licensed under the standard MIT terms.

The powerpc port was also originally written by Richard Pennington,
and later supplemented and integrated by John Spencer. It is licensed
under the standard MIT terms.

All other files which have no copyright comments are original works
produced specifically for use as part of this library, written either
by Rich Felker, the main author of the library, or by one or more
contibutors listed above. Details on authorship of individual files
can be found in the git version control history of the project. The
omission of copyright and license comments in each file is in the
interest of source tree size.

In addition, permission is hereby granted for all public header files
(include/* and arch/*/bits/*) and crt files intended to be linked into
applications (crt/*, ldso/dlstart.c, and arch/*/crt_arch.h) to omit
the copyright notice and permission notice otherwise required by the
license, and to use these files without any requirement of
attribution. These files include substantial contributions from:

Bobby Bingham
John Spencer
Nicholas J. Kain
Rich Felker
Richard Pennington
Stefan Kristiansson
Szabolcs Nagy

all of whom have explicitly granted such permission.

This file previously contained text expressing a belief that most of
the files covered by the above exception were sufficiently trivial not
to be subject to copyright, resulting in confusion over whether it
negated the permissions granted in the license. In the spirit of
permissive licensing, and of not having licensing issues being an
obstacle to adoption, that text has been removed.
`}),t[30]||=b(`h4`,null,`pixman`,-1),E(r,{code:`The following is the MIT license, agreed upon by most contributors.
Copyright holders of new code should use this license statement where
possible. They may also add themselves to the list below.

/*
 * Copyright 1987, 1988, 1989, 1998  The Open Group
 * Copyright 1987, 1988, 1989 Digital Equipment Corporation
 * Copyright 1999, 2004, 2008 Keith Packard
 * Copyright 2000 SuSE, Inc.
 * Copyright 2000 Keith Packard, member of The XFree86 Project, Inc.
 * Copyright 2004, 2005, 2007, 2008, 2009, 2010 Red Hat, Inc.
 * Copyright 2004 Nicholas Miell
 * Copyright 2005 Lars Knoll & Zack Rusin, Trolltech
 * Copyright 2005 Trolltech AS
 * Copyright 2007 Luca Barbato
 * Copyright 2008 Aaron Plattner, NVIDIA Corporation
 * Copyright 2008 Rodrigo Kumpera
 * Copyright 2008 André Tupinambá
 * Copyright 2008 Mozilla Corporation
 * Copyright 2008 Frederic Plourde
 * Copyright 2009, Oracle and/or its affiliates. All rights reserved.
 * Copyright 2009, 2010 Nokia Corporation
 *
 * Permission is hereby granted, free of charge, to any person obtaining a
 * copy of this software and associated documentation files (the "Software"),
 * to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense,
 * and/or sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice (including the next
 * paragraph) shall be included in all copies or substantial portions of the
 * Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.  IN NO EVENT SHALL
 * THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
 * DEALINGS IN THE SOFTWARE.
 */

`}),t[31]||=b(`h4`,null,`zlib`,-1),E(r,{code:`Copyright notice:

 (C) 1995-2025 Jean-loup Gailly and Mark Adler

  This software is provided 'as-is', without any express or implied
  warranty.  In no event will the authors be held liable for any damages
  arising from the use of this software.

  Permission is granted to anyone to use this software for any purpose,
  including commercial applications, and to alter it and redistribute it
  freely, subject to the following restrictions:

  1. The origin of this software must not be misrepresented; you must not
     claim that you wrote the original software. If you use this software
     in a product, an acknowledgment in the product documentation would be
     appreciated but is not required.
  2. Altered source versions must be plainly marked as such, and must not be
     misrepresented as being the original software.
  3. This notice may not be removed or altered from any source distribution.

  Jean-loup Gailly        Mark Adler
  jloup@gzip.org          madler@alumni.caltech.edu
`}),t[32]||=b(`h4`,null,`ca-certificates`,-1),E(r,{code:`https://gitlab.alpinelinux.org/alpine/aports/-/blob/3.18-stable/main/ca-certificates/APKBUILD
`}),t[33]||=b(`h4`,null,`netcat-openbsd`,-1),E(r,{code:`Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/
Source: http://www.openbsd.org/cgi-bin/cvsweb/src/usr.bin/nc/
Upstream-Name: netcat

Files: netcat.c
Copyright: 2001 Eric Jackson <ericj@monkey.org>
License: BSD-3-Clause

Files: nc.1
Copyright: 1996 David Sacerdote
License: BSD-3-Clause

Files: atomicio.*
Copyright: 2006 Damien Miller
           2005 Anil Madhavapeddy
           1995,1999 Theo de Raadt
License: BSD-2-Clause

Files: socks.c
Copyright: 1999 Niklas Hallqvist
           2004, 2005 Damien Miller
License: BSD-2-Clause

Files: Makefile
Copyright: The OpenBSD project
License: BSD-3-Clause

Files: debian/*
Copyright: 2008, 2009, 2010 Decklin Foster <decklin@red-bean.com>
           2008, 2009, 2010 Soren Hansen <soren@ubuntu.com>
           2012 Aron Xu <aron@debian.org>
           2016-2022 Guilhem Moulin <guilhem@debian.org>
License: BSD-3-Clause

Files: debian/checks/* debian/tests/*
Copyright: 2021-2022 Guilhem Moulin <guilhem@debian.org>
License: BSD-3-Clause

License: BSD-2-Clause
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 .
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR \`\`AS IS'' AND ANY EXPRESS OR
 IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
 OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
 IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
 INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
 THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

License: BSD-3-Clause
 Redistribution and use in source and binary forms, with or without
 modification, are permitted provided that the following conditions
 are met:
 .
 1. Redistributions of source code must retain the above copyright
    notice, this list of conditions and the following disclaimer.
 2. Redistributions in binary form must reproduce the above copyright
    notice, this list of conditions and the following disclaimer in the
    documentation and/or other materials provided with the distribution.
 3. The name of the author may not be used to endorse or promote products
    derived from this software without specific prior written permission.
 .
 THIS SOFTWARE IS PROVIDED BY THE AUTHOR \`\`AS IS'' AND ANY EXPRESS OR
 IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
 OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
 IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY DIRECT, INDIRECT,
 INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT
 NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF
 THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
`}),t[34]||=b(`h4`,null,`shadow`,-1),E(r,{code:`SPDX-License-Identifier: BSD-3-Clause

All files under this project either

1. fall under the BSD 3 clause license (by default).

2. carry an SPDX header declaring what license applies.

or

3. list a full custom license

This software is originally

 * Copyright (c) 1989 - 1994, Julianne Frances Haugh

 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. The name of the copyright holders or contributors may not be used to
 *    endorse or promote products derived from this software without
 *    specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
 * \`\`AS IS'' AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
 * LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A
 * PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT
 * HOLDERS OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
 * LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 * THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
`}),t[35]||=b(`h4`,null,`util-linux-login`,-1),E(r,{code:`                    GNU GENERAL PUBLIC LICENSE
                       Version 2, June 1991

 Copyright (C) 1989, 1991 Free Software Foundation, Inc.,
 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The licenses for most software are designed to take away your
freedom to share and change it.  By contrast, the GNU General Public
License is intended to guarantee your freedom to share and change free
software--to make sure the software is free for all its users.  This
General Public License applies to most of the Free Software
Foundation's software and to any other program whose authors commit to
using it.  (Some other Free Software Foundation software is covered by
the GNU Lesser General Public License instead.)  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
this service if you wish), that you receive source code or can get it
if you want it, that you can change the software or use pieces of it
in new free programs; and that you know you can do these things.

  To protect your rights, we need to make restrictions that forbid
anyone to deny you these rights or to ask you to surrender the rights.
These restrictions translate to certain responsibilities for you if you
distribute copies of the software, or if you modify it.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must give the recipients all the rights that
you have.  You must make sure that they, too, receive or can get the
source code.  And you must show them these terms so they know their
rights.

  We protect your rights with two steps: (1) copyright the software, and
(2) offer you this license which gives you legal permission to copy,
distribute and/or modify the software.

  Also, for each author's protection and ours, we want to make certain
that everyone understands that there is no warranty for this free
software.  If the software is modified by someone else and passed on, we
want its recipients to know that what they have is not the original, so
that any problems introduced by others will not reflect on the original
authors' reputations.

  Finally, any free program is threatened constantly by software
patents.  We wish to avoid the danger that redistributors of a free
program will individually obtain patent licenses, in effect making the
program proprietary.  To prevent this, we have made it clear that any
patent must be licensed for everyone's free use or not licensed at all.

  The precise terms and conditions for copying, distribution and
modification follow.

                    GNU GENERAL PUBLIC LICENSE
   TERMS AND CONDITIONS FOR COPYING, DISTRIBUTION AND MODIFICATION

  0. This License applies to any program or other work which contains
a notice placed by the copyright holder saying it may be distributed
under the terms of this General Public License.  The "Program", below,
refers to any such program or work, and a "work based on the Program"
means either the Program or any derivative work under copyright law:
that is to say, a work containing the Program or a portion of it,
either verbatim or with modifications and/or translated into another
language.  (Hereinafter, translation is included without limitation in
the term "modification".)  Each licensee is addressed as "you".

Activities other than copying, distribution and modification are not
covered by this License; they are outside its scope.  The act of
running the Program is not restricted, and the output from the Program
is covered only if its contents constitute a work based on the
Program (independent of having been made by running the Program).
Whether that is true depends on what the Program does.

  1. You may copy and distribute verbatim copies of the Program's
source code as you receive it, in any medium, provided that you
conspicuously and appropriately publish on each copy an appropriate
copyright notice and disclaimer of warranty; keep intact all the
notices that refer to this License and to the absence of any warranty;
and give any other recipients of the Program a copy of this License
along with the Program.

You may charge a fee for the physical act of transferring a copy, and
you may at your option offer warranty protection in exchange for a fee.

  2. You may modify your copy or copies of the Program or any portion
of it, thus forming a work based on the Program, and copy and
distribute such modifications or work under the terms of Section 1
above, provided that you also meet all of these conditions:

    a) You must cause the modified files to carry prominent notices
    stating that you changed the files and the date of any change.

    b) You must cause any work that you distribute or publish, that in
    whole or in part contains or is derived from the Program or any
    part thereof, to be licensed as a whole at no charge to all third
    parties under the terms of this License.

    c) If the modified program normally reads commands interactively
    when run, you must cause it, when started running for such
    interactive use in the most ordinary way, to print or display an
    announcement including an appropriate copyright notice and a
    notice that there is no warranty (or else, saying that you provide
    a warranty) and that users may redistribute the program under
    these conditions, and telling the user how to view a copy of this
    License.  (Exception: if the Program itself is interactive but
    does not normally print such an announcement, your work based on
    the Program is not required to print an announcement.)

These requirements apply to the modified work as a whole.  If
identifiable sections of that work are not derived from the Program,
and can be reasonably considered independent and separate works in
themselves, then this License, and its terms, do not apply to those
sections when you distribute them as separate works.  But when you
distribute the same sections as part of a whole which is a work based
on the Program, the distribution of the whole must be on the terms of
this License, whose permissions for other licensees extend to the
entire whole, and thus to each and every part regardless of who wrote it.

Thus, it is not the intent of this section to claim rights or contest
your rights to work written entirely by you; rather, the intent is to
exercise the right to control the distribution of derivative or
collective works based on the Program.

In addition, mere aggregation of another work not based on the Program
with the Program (or with a work based on the Program) on a volume of
a storage or distribution medium does not bring the other work under
the scope of this License.

  3. You may copy and distribute the Program (or a work based on it,
under Section 2) in object code or executable form under the terms of
Sections 1 and 2 above provided that you also do one of the following:

    a) Accompany it with the complete corresponding machine-readable
    source code, which must be distributed under the terms of Sections
    1 and 2 above on a medium customarily used for software interchange; or,

    b) Accompany it with a written offer, valid for at least three
    years, to give any third party, for a charge no more than your
    cost of physically performing source distribution, a complete
    machine-readable copy of the corresponding source code, to be
    distributed under the terms of Sections 1 and 2 above on a medium
    customarily used for software interchange; or,

    c) Accompany it with the information you received as to the offer
    to distribute corresponding source code.  (This alternative is
    allowed only for noncommercial distribution and only if you
    received the program in object code or executable form with such
    an offer, in accord with Subsection b above.)

The source code for a work means the preferred form of the work for
making modifications to it.  For an executable work, complete source
code means all the source code for all modules it contains, plus any
associated interface definition files, plus the scripts used to
control compilation and installation of the executable.  However, as a
special exception, the source code distributed need not include
anything that is normally distributed (in either source or binary
form) with the major components (compiler, kernel, and so on) of the
operating system on which the executable runs, unless that component
itself accompanies the executable.

If distribution of executable or object code is made by offering
access to copy from a designated place, then offering equivalent
access to copy the source code from the same place counts as
distribution of the source code, even though third parties are not
compelled to copy the source along with the object code.

  4. You may not copy, modify, sublicense, or distribute the Program
except as expressly provided under this License.  Any attempt
otherwise to copy, modify, sublicense or distribute the Program is
void, and will automatically terminate your rights under this License.
However, parties who have received copies, or rights, from you under
this License will not have their licenses terminated so long as such
parties remain in full compliance.

  5. You are not required to accept this License, since you have not
signed it.  However, nothing else grants you permission to modify or
distribute the Program or its derivative works.  These actions are
prohibited by law if you do not accept this License.  Therefore, by
modifying or distributing the Program (or any work based on the
Program), you indicate your acceptance of this License to do so, and
all its terms and conditions for copying, distributing or modifying
the Program or works based on it.

  6. Each time you redistribute the Program (or any work based on the
Program), the recipient automatically receives a license from the
original licensor to copy, distribute or modify the Program subject to
these terms and conditions.  You may not impose any further
restrictions on the recipients' exercise of the rights granted herein.
You are not responsible for enforcing compliance by third parties to
this License.

  7. If, as a consequence of a court judgment or allegation of patent
infringement or for any other reason (not limited to patent issues),
conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot
distribute so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you
may not distribute the Program at all.  For example, if a patent
license would not permit royalty-free redistribution of the Program by
all those who receive copies directly or indirectly through you, then
the only way you could satisfy both it and this License would be to
refrain entirely from distribution of the Program.

If any portion of this section is held invalid or unenforceable under
any particular circumstance, the balance of the section is intended to
apply and the section as a whole is intended to apply in other
circumstances.

It is not the purpose of this section to induce you to infringe any
patents or other property right claims or to contest validity of any
such claims; this section has the sole purpose of protecting the
integrity of the free software distribution system, which is
implemented by public license practices.  Many people have made
generous contributions to the wide range of software distributed
through that system in reliance on consistent application of that
system; it is up to the author/donor to decide if he or she is willing
to distribute software through any other system and a licensee cannot
impose that choice.

This section is intended to make thoroughly clear what is believed to
be a consequence of the rest of this License.

  8. If the distribution and/or use of the Program is restricted in
certain countries either by patents or by copyrighted interfaces, the
original copyright holder who places the Program under this License
may add an explicit geographical distribution limitation excluding
those countries, so that distribution is permitted only in or among
countries not thus excluded.  In such case, this License incorporates
the limitation as if written in the body of this License.

  9. The Free Software Foundation may publish revised and/or new versions
of the General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

Each version is given a distinguishing version number.  If the Program
specifies a version number of this License which applies to it and "any
later version", you have the option of following the terms and conditions
either of that version or of any later version published by the Free
Software Foundation.  If the Program does not specify a version number of
this License, you may choose any version ever published by the Free Software
Foundation.

  10. If you wish to incorporate parts of the Program into other free
programs whose distribution conditions are different, write to the author
to ask for permission.  For software which is copyrighted by the Free
Software Foundation, write to the Free Software Foundation; we sometimes
make exceptions for this.  Our decision will be guided by the two goals
of preserving the free status of all derivatives of our free software and
of promoting the sharing and reuse of software generally.

                            NO WARRANTY

  11. BECAUSE THE PROGRAM IS LICENSED FREE OF CHARGE, THERE IS NO WARRANTY
FOR THE PROGRAM, TO THE EXTENT PERMITTED BY APPLICABLE LAW.  EXCEPT WHEN
OTHERWISE STATED IN WRITING THE COPYRIGHT HOLDERS AND/OR OTHER PARTIES
PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED
OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.  THE ENTIRE RISK AS
TO THE QUALITY AND PERFORMANCE OF THE PROGRAM IS WITH YOU.  SHOULD THE
PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF ALL NECESSARY SERVICING,
REPAIR OR CORRECTION.

  12. IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MAY MODIFY AND/OR
REDISTRIBUTE THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES,
INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING
OUT OF THE USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED
TO LOSS OF DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY
YOU OR THIRD PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER
PROGRAMS), EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE
POSSIBILITY OF SUCH DAMAGES.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
convey the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software; you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation; either version 2 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License along
    with this program; if not, write to the Free Software Foundation, Inc.,
    51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.

Also add information on how to contact you by electronic and paper mail.

If the program is interactive, make it output a short notice like this
when it starts in an interactive mode:

    Gnomovision version 69, Copyright (C) year name of author
    Gnomovision comes with ABSOLUTELY NO WARRANTY; for details type \`show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type \`show c' for details.

The hypothetical commands \`show w' and \`show c' should show the appropriate
parts of the General Public License.  Of course, the commands you use may
be called something other than \`show w' and \`show c'; they could even be
mouse-clicks or menu items--whatever suits your program.

You should also get your employer (if you work as a programmer) or your
school, if any, to sign a "copyright disclaimer" for the program, if
necessary.  Here is a sample; alter the names:

  Yoyodyne, Inc., hereby disclaims all copyright interest in the program
  \`Gnomovision' (which makes passes at compilers) written by James Hacker.

  <signature of Ty Coon>, 1 April 1989
  Ty Coon, President of Vice

This General Public License does not permit incorporating your program into
proprietary programs.  If your program is a subroutine library, you may
consider it more useful to permit linking proprietary applications with the
library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.
`})])])}}},$o=e({default:()=>rs,redirects:()=>ns,title:()=>ts}),es={class:`markdown-body`},ts=`Common web client errors`,ns=[`wsl2`],rs={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Common web client errors`,redirects:[`wsl2`]}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`CodeBlock`);return z(),v(`div`,es,[t[15]||=f(`<p>This section describes some common errors that may be encountered when using the RAWeb web client, along with their possible causes and solutions.</p><h2 id="code516">The requested resource was not found</h2><p>This error indicates that the requested RemoteApp or desktop resource could not be found. This is most likely to occur if the resource was renamed or deleted after the user accessed the RAWeb web client. To resolve this issue, ensure that the resource exists and that the user has permission to access it.</p><h2 id="code403">You are not authorized to access this resource</h2><p>This error indicates that the user does not have permission to access the requested RemoteApp or desktop resource. To resolve this issue, ensure that the user has been granted access to the resource in RAWeb.</p><h2 id="code10001">The RDP file is missing the full address property</h2><p>This error indicates that RAWeb was unable to find a valid address for the requested RemoteApp or desktop resource. This error appears when the resource does not have the <em>full address</em> or <em>alternate full address</em> properties set in its RDP file. To resolve this issue, ensure that the resource’s RDP file includes a valid <em>full address</em> or <em>alternate full address</em> property.</p><h2 id="code10010">The specified remote host could not be reached.</h2><p>This error indicates that the RAWeb server was unable to connect to the remote host specified in the requested RemoteApp or desktop resource’s RDP file. This may be due to network connectivity issues, firewall settings, or incorrect address information in the RDP file. To resolve this issue, verify that the RAWeb server can reach the remote host and that the address information in the RDP file is correct.</p><h2 id="code10038">The specified gateway server could not be reached.</h2><p>This error indicates that the RAWeb server was unable to connect to the gateway server specified in the requested RemoteApp or desktop resource’s RDP file. This may be due to network connectivity issues, firewall settings, or incorrect address information in the RDP file. To resolve this issue, verify that the RAWeb server can reach the gateway server and that the gateway information in the RDP file is correct.</p><h2 id="code10027">The specified remote host refused the connection.</h2><p>The remote host is likely behind a reverse proxy that is blocking connections or a docker container that is offline or not exposed on the specified port.</p><p>See also: <a href="docs/web-client/errors/#code10010">The specified remote host could not be reached</a>.</p><h2 id="code10039">The specified gateway server refused the connection.</h2><p>The gateway server is likely behind a reverse proxy that is blocking connections or a docker container that is offline or not exposed on the specified port.</p><p>See also: <a href="docs/web-client/errors/#code10038">The specified gateway server could not be reached</a>.</p><h2 id="code10009">Error checking server certificate</h2><p>RAWeb encountered an error while attempting to validate the server certificate presented by the remote host. Review the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-tunnel-</code> for more details about the specific error encountered.</p><h2 id="code10040">Error checking gateway server certificate</h2><p>RAWeb encountered an error while attempting to validate the server certificate presented by the gateway server. Review the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-tunnel-</code> for more details about the specific error encountered.</p><h2 id="code10026">Timeout while checking server certificate</h2><p>See <a href="docs/web-client/errors/#code10009">Error checking server certificate</a>.</p><h2 id="code10041">Timeout while checking gateway server certificate</h2><p>See <a href="docs/web-client/errors/#code10040">Error checking gateway server certificate</a>.</p><h2 id="code10032">Failed to resolve hostname to an IPv4 address</h2><p>This error indicates that RAWeb was unable to resolve the hostname specified in the requested RemoteApp or desktop resource’s RDP file to an IPv4 address. This may be due to DNS configuration issues or an incorrect hostname in the RDP file. To resolve this issue, verify that the RAWeb server can resolve the hostname and that the hostname in the RDP file is correct.</p><p>A hostname must resolve to an IPv4 address when <em>full address</em> or <em>alternate full address</em> properties in the RDP file use a hostname rather than an IP address. RAWeb does not currently support using IPv6 addresses for these properties.</p><h2 id="code10043">Failed to resolve gateway hostname to an IPv4 address</h2><p>This error indicates that RAWeb was unable to resolve the gateway hostname specified in the requested RemoteApp or desktop resource’s RDP file to an IPv4 address. This may be due to DNS configuration issues or an incorrect gateway hostname in the RDP file. To resolve this issue, verify that the RAWeb server can resolve the gateway hostname and that the gateway hostname in the RDP file is correct.</p><p>A hostname must resolve to an IPv4 address when the <em>gatewayhostname:s:</em> property in the RDP file uses a hostname rather than an IP address. RAWeb does not currently support using IPv6 addresses for this property.</p><h2 id="code10005">Domain, username, and password must be provided.</h2><p>This error indicates that the RAWeb server did not receive the necessary credentials to authenticate the user to the remote host. To resolve this issue, ensure that the user provides a valid domain, username, and password when connecting to the RemoteApp or desktop resource via the web client.</p><h2 id="code10008">Gateway username and password must be provided</h2><p>When a resource’s RDP file includes the <code>gatewayhostname:s:</code> property, RAWeb will connect to the resource via the gateway rather than connecting directly. This error indicates that RAWeb was unable to obtain the necessary gateway credentials from the web client.</p><p>To resolve this issue, ensure that the user provides valid gateway credentials when connecting to the RemoteApp or desktop resource via the web client. The web client will prompt the user for their gateway credentials after they provide their credentials for the terminal server.</p><h2 id="code769">The provided credentials are invalid</h2><p>This error indicates that the credentials provided for the remote host or gateway were invalid. To resolve this issue, ensure that you specify the correct domain, username, and password when connecting to the RemoteApp or desktop resource via the web client.</p><h3>Gateway server credentials</h3><p>If the resource is configured to connect via a gateway, ensure that the correct gateway credentials are also provided.</p><p>RAWeb cannot determine whether the credentials are invalid for the remote host or the gateway. After a credential failure, the web client will prompt the user to re-enter their credentials for both the remote host and the gateway.</p><p>The prompt order will always be the same: (1) gateway credentials, and then (2) remote host credentials. If the user enters invalid credentials for either the gateway or the remote host, this error will be displayed.</p><h3>Invalid gateway servers</h3><p>If the resource is configured to connect via a gateway, but the specified gateway hostname is not a valid gateway server, this error may also appear. Specifically, the web client will display the following text: “<em>SSL/TLS connection failed (untrusted/self-signed certificate?)</em>”.</p><h2 id="code519-1">The provided credentials are invalid (wrong security type)</h2><p>See <a href="docs/web-client/errors/#code769">The provided credentials are invalid</a>.</p><h2 id="code519">The connection was refused by the remote host</h2><p>This error indicates that the remote desktop host has rejected the connection attempt from RAWeb. This may be due to the remote host being configured to reject connections from the RAWeb server, network connectivity issues, incorrect RDP security type, or invalid credentials.</p><h3>Invalid credentials</h3><p>In most cases, this error appears when the provided credentials are incorrect. See <a href="docs/web-client/errors/#code769">The provided credentials are invalid</a> for more information.</p><h3>Invalid gateway servers</h3><p>If the resource is configured to connect via a gateway, but the specified gateway hostname is not a valid gateway server, this error may also appear. Specifically, the web client will display the following text: “<em>SSL/TLS connection failed (untrusted/self-signed certificate?)</em>”.</p><p>If the address is not reachable, the <a href="docs/web-client/errors/#code10038">The specified gateway server could not be reached</a> error will occur instead.</p><h3>Other errors</h3><p>This error code is the catch-all error for any connection refusal from a remote host or gateway server. The error dialog on the web client will display the specific error message returned by the remote desktop proxy service (guacd).</p><h2 id="code771">The connection is forbidden</h2><p>This error indicates that the remote desktop host has rejected the connection attempt from RAWeb. This may be due to the remote host being configured to reject connections from the RAWeb server, or due to network connectivity issues.</p><p>Changing your credentials will not resolve this issue.</p><h2 id="code10017">Failed to install the remote desktop proxy service</h2><p>This error occurs when RAWeb is configured to host its own instance of guacd using WSL2, but RAWeb is unable to install the remote desktop proxy service within WSL2. This may be due to issues with the WSL2 installation or configuration on the RAWeb server.</p>`,60),b(`p`,null,[t[1]||=w(`To resolve the error, ensure that WSL2 is properly installed and configured on the RAWeb server. Refer to the `,-1),E(n,{to:`/docs/web-client/prerequisites`},{default:N(()=>[...t[0]||=[w(`Web client prerequisites documentation`,-1)]]),_:1}),t[2]||=w(` for more information on setting up WSL2 for RAWeb.`,-1)]),t[16]||=b(`p`,null,[w(`For specific details about the error encountered, review the latest log file in `),b(`code`,null,`C:\\Program Files\\RAWeb\\<IIS Web Site Name>\\<Web Site Path>\\<version>\\App_Data\\logs`),w(` that starts with `),b(`code`,null,`guacd-`),w(`.`)],-1),t[17]||=b(`h2`,{id:`code10014`},`The remote desktop proxy service did not start in time`,-1),t[18]||=b(`p`,null,`This error occurs if the remote desktop proxy service within WSL2 fails to start within 30 seconds. Your host system may be under heavy load, preventing WSL2 from starting the service in a timely manner.`,-1),t[19]||=b(`h2`,{id:`code10015`},`The remote desktop proxy service is not installed on the server`,-1),b(`p`,null,[t[4]||=w(`This error indicates that RAWeb is configured to use its own instance of guacd via WSL2, but the remote desktop proxy service has not been installed within WSL2. To resolve this issue, ensure that WSL2 is properly installed and configured on the RAWeb server. Refer to the `,-1),E(n,{to:`/docs/web-client/prerequisites`},{default:N(()=>[...t[3]||=[w(`Web client prerequisites documentation`,-1)]]),_:1}),t[5]||=w(` for more information on setting up WSL2 for RAWeb.`,-1)]),t[20]||=b(`h2`,{id:`code10016`},`The Windows Subsystem for Linux is not installed on the server`,-1),b(`p`,null,[t[7]||=w(`This error indicates that RAWeb is configured to use its own instance of guacd via WSL2, but WSL2 is not installed on the RAWeb server. To resolve this issue, install and configure WSL2 on the RAWeb server. Refer to the `,-1),E(n,{to:`/docs/web-client/prerequisites`},{default:N(()=>[...t[6]||=[w(`Web client prerequisites documentation`,-1)]]),_:1}),t[8]||=w(` for more information on setting up WSL2 for RAWeb.`,-1)]),t[21]||=b(`h2`,{id:`code10022`},`The remote desktop proxy service failed to install`,-1),t[22]||=b(`p`,null,`This error indicates that RAWeb was unable to install the remote desktop proxy service within WSL2. This may be due to issues with the WSL2 installation or configuration on the RAWeb server.`,-1),t[23]||=b(`p`,null,[w(`For specific details about the error encountered, review the latest log file in `),b(`code`,null,`C:\\Program Files\\RAWeb\\<IIS Web Site Name>\\<Web Site Path>\\<version>\\App_Data\\logs`),w(` that starts with `),b(`code`,null,`guacd-`),w(`.`)],-1),t[24]||=b(`h2`,{id:`code10023`},`The Windows Subsystem for Linux optional component is not installed on the server`,-1),t[25]||=b(`p`,null,`This error indicates that RAWeb is configured to use its own instance of guacd via WSL2, but the “Windows Subsystem for Linux” optional Windows component is not enabled on the RAWeb server.`,-1),t[26]||=b(`p`,null,`To resolve this issue, run the following command in PowerShell as an administrator on the RAWeb server:`,-1),E(r,{class:`language-powershell`,code:`wsl.exe --install --no-distribution
`}),t[27]||=b(`h2`,{id:`code10024`},`The Virtual Machine Platform optional component is not installed on the server`,-1),t[28]||=b(`p`,null,`This error indicates that RAWeb is configured to use its own instance of guacd via WSL2, but the “Virtual Machine Platform” optional Windows component is not enabled on the RAWeb server.`,-1),t[29]||=b(`p`,null,`To resolve this issue, run the following command in PowerShell as an administrator on the RAWeb server:`,-1),E(r,{class:`language-powershell`,code:`Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform -All
`}),t[30]||=b(`h2`,{id:`code10028`},`The Virtual Machine Platform is unavailable`,-1),t[31]||=b(`p`,null,`This error indicates that RAWeb is configured to use its own instance of guacd via WSL2, but the “Virtual Machine Platform” feature is unavailable. This may occur if the RAWeb server is running within a virtual machine that does not have nested virtualization enabled.`,-1),b(`p`,null,[t[10]||=w(`See the `,-1),E(n,{to:`/docs/web-client/prerequisites#wsl-hyperv`},{default:N(()=>[...t[9]||=[w(`Web client prerequisites documentation`,-1)]]),_:1}),t[11]||=w(` for more information on enabling nested virtualization for virtual machines.`,-1)]),t[32]||=f(`<h2 id="code10025">An error with the Windows Subsystem for Linux prevented the remote desktop proxy service from installing or starting</h2><p>This error indicates that RAWeb encountered an error with WSL2 while attempting to install or start the remote desktop proxy service. This may be due to issues with the WSL2 installation or configuration on the RAWeb server.</p><p>Review the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-</code> for more details about the specific error encountered.</p><h2 id="code10013">The remote desktop proxy service failed to start</h2><p>This error occurs when RAWeb is configured to host its own instance of guacd using WSL2, but RAWeb is unable to start the remote desktop proxy service within WSL2. This may be due to issues with the WSL2 installation or configuration on the RAWeb server.</p><p>Review the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-tunnel-</code> for more details about the specific error encountered.</p><h2 id="code10011">Guacd address is not properly configured</h2><p>This error occurs when RAWeb is configured to use an external guacd server, but the address provided is invalid or unreachable.</p>`,8),b(`p`,null,[t[13]||=w(`To resolve this issue, edit the “Allow the web client connection method” policy in RAWeb to provide a valid and reachable guacd server address. Refer to the `,-1),E(n,{to:`/docs/web-client/prerequisites#opt2`},{default:N(()=>[...t[12]||=[w(`Option 2. Provide an address to an existing guacd server`,-1)]]),_:1}),t[14]||=w(` for specific instructions on configuring RAWeb to use an external guacd server.`,-1)]),t[33]||=f(`<h2 id="code10033">The web client is using an unsupported Guacamole protocol version</h2><p>The web client is using a version of the Guacamole protocol that is not supported by the remote desktop proxy service. This may occur if the web client is outdated.</p><p>To resolve this issue, ensure that the web client is up to date. The web client can be force updated by clearing the browser cache or performing a hard refresh (Ctrl + F5) multiple times while on the RAWeb web app.</p><h2 id="code10018">The specified connection file must not specify a file to open on the terminal server</h2><p>This error indicates that the RDP file for the requested RemoteApp resource includes the <code>remoteapplicationmode:i:1</code> value and the <code>remoteapplicationfile:s:</code> property. The <code>remoteapplicationfile:s:</code> property is not supported for RemoteApp resources connected via the RAWeb web client.</p><p>To resolve this issue, remove the <code>remoteapplicationfile:s:</code> property from the resource’s RDP file.</p><h2 id="code10019">The specified connection file must specify a program to open on the terminal server</h2><p>This error indicates that the RDP file for the requested RemoteApp resource includes the <code>remoteapplicationmode:i:1</code> value but does not include the <code>remoteapplicationprogram:s:</code> property. The <code>remoteapplicationprogram:s:</code> property is required for RemoteApp resources.</p><p>To resolve this issue, ensure that the resource’s RDP file includes the <code>remoteapplicationprogram:s:</code> property with a valid program path.</p><h2 id="code10020">The specified connection file must not expand the command line parameters on the terminal server</h2><p>This error indicates that the RDP file for the requested RemoteApp resource includes the <code>remoteapplicationmode:i:1</code> value and the <code>remoteapplicationexpandcmdline:i:1</code> property. The <code>remoteapplicationexpandcmdline:i:1</code> property is not supported for RemoteApp resources connected via the RAWeb web client.</p><p>To resolve this issue, remove the <code>remoteapplicationexpandcmdline:i:1</code> property from the resource’s RDP file.</p><h2 id="code10021">Connections to packaged applications must connect via C:\\Windows\\explorer.exe</h2><p>This error indicates that the RDP file for the requested packaged application resource does not specify <code>C:\\Windows\\explorer.exe</code> as the program to launch on the terminal server. Packaged applications must launch via <code>C:\\Windows\\explorer.exe</code> to ensure proper functionality.</p><p>Packaged applications are identified by the presence of the <code>shell:AppsFolder</code> in the <code>remoteapplicationcmdline:s:</code> property value of the resource’s RDP file.</p><p>To resolve this issue, ensure that the resource’s RDP file specifies <code>C:\\Windows\\explorer.exe</code> as the program to launch on the terminal server. RemoteApps added via the RAWeb management interface will automatically be configured to use <code>C:\\Windows\\explorer.exe</code> for packaged applications.</p><h2 id="code10029">The guacd server could not be reached</h2><p>This error indicates that RAWeb is configured to use an external guacd server, but RAWeb was unable to connect to the specified guacd server. This may be due to network connectivity issues, firewall settings, or incorrect address information.</p><p>To resolve this issue, verify that the RAWeb server can reach the guacd server and that the address information is correct. Additionally, verify that the guacd server is running and accepting connections.</p><h2 id="code10030">The guacd server refused the connection</h2><p>See <a href="docs/web-client/errors/#code10029">The guacd server could not be reached</a>.</p><h2 id="code10031">An unexpected error occurred when attempting to connect to the guacd server</h2><p>This error indicates that an unexpected error occurred while RAWeb was attempting to connect to the guacd server. This may be due to network connectivity issues, firewall settings, or other unforeseen problems.</p><p>Review the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-tunnel-</code> for more details about the error.</p><h2 id="code10034">An unexpected error occurred during the remote desktop session</h2><p>This error indicates that an unexpected error occurred during the remote desktop session between the web client and the remote host.</p><p>Review the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-tunnel-</code> for more details about the error.</p><h2 id="code10035">The remote desktop proxy service is stopping and cannot be started at this time</h2><p>This error indicates that RAWeb is configured to host its own instance of guacd using WSL2, but the remote desktop proxy service within WSL2 is currently stopping and cannot be started at this time.</p><p>Specifically, this error occurs when RAWeb has been instructed to stop its instance of guacd, but then a new web client connection attempt is made before guacd has fully stopped. This error is only shown if it has been more than 20 seconds since the stop request was made.</p><p>This may occur if the RAWeb server is under heavy load or if there are issues with the WSL2 installation or configuration.</p><p>Check the latest log file in <code>C:\\Program Files\\RAWeb\\&lt;IIS Web Site Name&gt;\\&lt;Web Site Path&gt;\\&lt;version&gt;\\App_Data\\logs</code> that starts with <code>guacd-</code> for an error message indicating that the guacd WSK instance failed to terminate.</p><h2 id="code10002">Failed to retrieve the server’s SSL certificate</h2><p>The RAWeb server was unable to retrieve the SSL certificate from the remote host. This may be due to network connectivity issues, firewall settings, or incorrect address information.</p><h2 id="code10036">Failed to retrieve the gateway server’s SSL certificate</h2><p>The RAWeb server was unable to retrieve the SSL certificate from the gateway server. This may be due to network connectivity issues, firewall settings, or incorrect address information.</p><h2 id="code10042">Gateway usage method indicates a gateway should be used, but no gateway hostname is specified</h2><p>This error indicates that the RDP file for the requested RemoteApp or desktop resource specifies a gateway usage method (<code>gatewayusagemethod:i:</code>) that requires or allows a gateway to be used, but the <code>gatewayhostname:s:</code> property is not set in the RDP file.</p><p>To fix this issue, ensure that the RDP file includes a valid <code>gatewayhostname:s:</code> property when the <code>gatewayusagemethod:i:</code> property is set to a value that requires or allows a gateway to be used. Use a value of <code>1</code> (Always use a gateway) or <code>2</code> (Use if no direct connection is possible).</p>`,39)])}}},is=e({default:()=>ls,nav_title:()=>ss,redirects:()=>cs,title:()=>os}),as={class:`markdown-body`},os=`Install web client software prerequisites`,ss=`Required software`,cs=[`wsl2-install`],ls={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Install web client software prerequisites`,nav_title:`Required software`,redirects:[`wsl2-install`]}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`CodeBlock`),i=Q(`RouterLink`);return z(),v(`div`,as,[t[16]||=b(`p`,null,[w(`The web client requires the RAWeb server to have access to a `),b(`a`,{href:`https://guacamole.apache.org/`,target:`_blank`,rel:`noopener noreferrer`},`Guacamole`),w(` daemon (`),b(`a`,{href:`https://hub.docker.com/r/guacamole/guacd/`,target:`_blank`,rel:`noopener noreferrer`},`guacd`),w(`). There are two options for providing guacd to RAWeb:`)],-1),t[17]||=b(`ul`,null,[b(`li`,null,[b(`a`,{href:`docs/web-client/prerequisites/#opt1`},`Option 1. Allow RAWeb to start its own guacd instance`),w(` (recommended for most environments)`)]),b(`li`,null,[b(`a`,{href:`docs/web-client/prerequisites/#opt2`},`Option 2. Provide an address to an existing guacd server`)])],-1),E(n,{severity:`attention`,title:`You only need to follow these instructions once.`},{default:N(()=>[...t[0]||=[w(` When you upgrade RAWeb, you do not need to repeat these steps unless you are switching to a different option for providing guacd. `,-1)]]),_:1}),E(n,null,{default:N(()=>[...t[1]||=[w(` These prerequisites are only necessary if you plan to use the web client connection method. `,-1)]]),_:1}),t[18]||=b(`h1`,{id:`opt1`},`Option 1. Allow RAWeb to start its own guacd instance`,-1),t[19]||=b(`p`,null,`RAWeb can start its own guacd instance when a user first accesses the web client. This option requires a system-wide installation of Windows Subsystem for Linux 2 (WSL2) to be available on the RAWeb server. Use the following steps to install WSL2 and ensure it is ready for RAWeb to use.`,-1),E(n,null,{default:N(()=>[...t[2]||=[w(` On Windows 11 or Windows Server 2022 Desktop Experience or newer, you may be able to skip the first two steps. `,-1)]]),_:1}),b(`ol`,null,[t[4]||=f(`<li><p><strong>Download the latest system-wide installer for Windows Subsystem for Linux from <a href="https://github.com/microsoft/WSL/releases/latest" target="_blank" rel="noopener noreferrer">https://github.com/microsoft/WSL/releases/latest.</a></strong> <br> Be sure to choose the <em>msi</em> installer, not the <em>msixbundle</em>.</p></li><li><p><strong>Run the installer.</strong> <br> When it completes, it will automatically close the installation window.</p></li><li><p><strong>Open PowerShell as an administrator.</strong> <br> Press the Windows key + X, then select PowerShell (Administrator) or Terminal (Administrator).</p></li>`,3),b(`li`,null,[t[3]||=b(`p`,null,[b(`strong`,null,`Copy and paste the following command, and then press enter.`),w(),b(`br`),w(` This command will enable the “Windows Subsystem for Linux” and “Virtual Machine Platform” optional Windows components if they are not already enabled.`)],-1),E(r,{class:`language-powershell`,code:`wsl.exe --install --no-distribution
`})]),t[5]||=b(`li`,null,[b(`p`,null,[b(`strong`,null,`Restart the server or PC if prompted.`),w(),b(`br`),w(` Enabling the virtual machine platform requires a restart to actually enable the feature.`)])],-1)]),E(n,{title:`Storage consideration`},{default:N(()=>[...t[6]||=[b(`p`,null,[w(`The `),b(`code`,null,`guacd`),w(` image used by RAWeb consumes 30-40 megabytes of disk space. If you choose this option, ensure that the RAWeb server has sufficient disk space to accommodate the image.`)],-1)]]),_:1}),E(n,{severity:`caution`,title:`Virtual Machine Platform requirement`},{default:N(()=>[t[7]||=w(` If the "Windows Subsystem for Linux" optional Windows component was already enabled before step 4, you must manually enable the "Virtual Machine Platform" optional Windows component. To do this, run the following command in PowerShell as an administrator: `,-1),E(r,{class:`language-powershell`,code:`Enable-WindowsOptionalFeature -Online -FeatureName VirtualMachinePlatform -All
`}),t[8]||=b(`p`,null,`After running the command, restart the server or PC to apply the changes.`,-1)]),_:1}),b(`p`,null,[t[10]||=w(`Review the `,-1),E(i,{to:`/docs/web-client/about/`},{default:N(()=>[...t[9]||=[w(`capabilities and considerations`,-1)]]),_:1}),t[11]||=w(` page for additional information about the web client and guacd.`,-1)]),t[20]||=b(`h2`,{id:`wsl-hyperv`},`If RAWeb is running within a virtual machine`,-1),t[21]||=b(`p`,null,`If you are running RAWeb within a Hyper-V virtual machine, you must also enable nested virtualization for the VM. Without nested virtualization, WSL2 will not be able to start, preventing RAWeb from starting guacd. To enable nested virtualization, shut down the VM and run the following command in PowerShell as an administrator on the Hyper-V host:`,-1),E(r,{code:`Set-VMProcessor -VMName <VMName> -ExposeVirtualizationExtensions $true
`}),E(n,{severity:`caution`,title:`AMD processor limitation`},{default:N(()=>[...t[12]||=[w(` Windows versions prior to Windows 11 and Windows Server 2025 do not support nested virtualization on AMD processors. `,-1)]]),_:1}),t[22]||=f(`<p>If you are using a different hypervisor, refer to its documentation for instructions on enabling nested virtualization.</p><h1 id="opt2">Option 2. Provide an address to an existing guacd server</h1><p>You can provide RAWeb the address of an existing guacd server. Be cautious when using this option; guacd does not have built-in authentication, so if the guacd server is accessible to unauthorized users, they could potentially access desktops and applications through it.</p><p>To provide RAWeb with the address of an existing guacd server, follow these steps:</p><ol><li>Open the RAWeb web interface.</li><li>Sign in to RAWeb as an administrator.</li><li>Go to the <strong>Settings</strong> page and click the <strong>Policies</strong> tab.</li><li>Select the <strong>Allow the web client connection method</strong> policy.</li><li>If you see a choice between “Use an RAWeb-managed guacd container” and “Use an externally-managed guacd instance”, select <strong>Use an externally-managed guacd instance</strong> option.</li><li>Enter the hostname or IP address and port of the guacd server in the <strong>External address</strong> fields.</li><li>Click <strong>OK</strong> to apply the policy changes.</li></ol>`,5),b(`p`,null,[t[14]||=w(`Review the `,-1),E(i,{to:`/docs/web-client/about/`},{default:N(()=>[...t[13]||=[w(`capabilities and considerations`,-1)]]),_:1}),t[15]||=w(` page for additional information about the web client and guacd.`,-1)])])}}},us=e({default:()=>ms,nav_title:()=>ps,title:()=>fs}),ds={class:`markdown-body`},fs=`Signing generated executables and scripts`,ps=`Code signing`,ms={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Signing generated executables and scripts`,nav_title:`Code signing`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,ds,[b(`p`,null,[t[1]||=w(`RAWeb’s GitHub Actions workflows (`,-1),t[2]||=b(`code`,null,`release.yaml`,-1),t[3]||=w(` and `,-1),t[4]||=b(`code`,null,`preview-backend.yaml`,-1),t[5]||=w(`) automatically sign every `,-1),t[6]||=b(`code`,null,`.exe`,-1),t[7]||=w(` and `,-1),t[8]||=b(`code`,null,`.ps1`,-1),t[9]||=w(` file they produce or ship using `,-1),t[10]||=b(`a`,{href:`https://about.signpath.io/`,target:`_blank`,rel:`noopener noreferrer`},`SignPath.io`,-1),t[11]||=w(`, via a certificate from the `,-1),t[12]||=b(`a`,{href:`https://signpath.org/`,target:`_blank`,rel:`noopener noreferrer`},`SignPath Foundation`,-1),t[13]||=w(`. See `,-1),E(n,{to:`/docs/code-signing/policy`},{default:N(()=>[...t[0]||=[w(`Code signing policy`,-1)]]),_:1}),t[14]||=w(` for who can approve a signing request.`,-1)]),E(r,{title:`Requires a maintainer with repo admin access`,severity:`caution`},{default:N(()=>[...t[15]||=[w(` Adding or changing signing credentials requires access to the repository's Actions secrets. Only repository owners and maintainers can do this. `,-1)]]),_:1}),t[16]||=f(`<h2>Required repository secret</h2><table><thead><tr><th>Secret</th><th>Description</th></tr></thead><tbody><tr><td><code>SIGNPATH_API_TOKEN</code></td><td>API token for the RAWeb SignPath project.</td></tr></tbody></table><p>In the repository, go to <strong>Settings &gt; Secrets and variables &gt; Actions</strong>, click <strong>New repository secret</strong>, name it <code>SIGNPATH_API_TOKEN</code>, and paste in the API token from the SignPath dashboard.</p><p>If <code>SIGNPATH_API_TOKEN</code> is not available (for example, pull requests from forks don’t have access to repository secrets), signing is skipped and a notice is logged instead of failing the build.</p>`,4)])}}},hs=e({default:()=>ys,nav_title:()=>vs,title:()=>_s}),gs={class:`markdown-body`},_s=`Code signing policy`,vs=`Code signing policy`,ys={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Code signing policy`,nav_title:`Code signing policy`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`RouterLink`);return z(),v(`div`,gs,[t[6]||=b(`p`,null,[w(`Free code signing is provided by `),b(`a`,{href:`https://about.signpath.io/`,target:`_blank`,rel:`noopener noreferrer`},`SignPath.io`),w(`. The certificate is provided by `),b(`a`,{href:`https://signpath.org/`,target:`_blank`,rel:`noopener noreferrer`},`SignPath Foundation`),w(`.`)],-1),E(n,{title:`Privacy policy`,severity:`attention`},{default:N(()=>[...t[0]||=[w(` See our `,-1),b(`a`,{href:`/docs/code-signing/privacy-policy`},`privacy policy`,-1),w(` for details about what data is processed while building, signing, and distributing RAWeb releases, including links to the privacy policies of third-party services involved. `,-1)]]),_:1}),t[7]||=f(`<h2>Who can commit to this repository</h2><p>Anyone can propose changes by opening a pull request, but changes are only merged into the repository by collaborators with write access. Currently, collaborators are:</p><ul><li><strong>Kim Knight</strong> (<a href="https://github.com/kimmknight" target="_blank" rel="noopener noreferrer">@kimmknight</a>)</li><li><strong>Jack Buehner</strong> (<a href="https://github.com/jackbuehner" target="_blank" rel="noopener noreferrer">@jackbuehner</a>)</li><li><strong>MrBrianGale</strong> (<a href="https://github.com/MrBrianGale" target="_blank" rel="noopener noreferrer">@MrBrianGale</a>)</li></ul><h2>Who can approve a release for signing</h2><p>Releases of RAWeb, and the signing requests submitted to SignPath as part of building a release, are approved by one of the following individuals:</p><ul><li><strong>Jack Buehner</strong> (<a href="https://github.com/jackbuehner" target="_blank" rel="noopener noreferrer">@jackbuehner</a>)</li><li><strong>Kim Knight</strong> (<a href="https://github.com/kimmknight" target="_blank" rel="noopener noreferrer">@kimmknight</a>)</li></ul><h2>How signing works</h2>`,7),b(`p`,null,[t[2]||=w(`RAWeb’s release workflow (`,-1),t[3]||=b(`code`,null,`.github/workflows/release.yaml`,-1),t[4]||=w(`) builds the project’s executables and submits a signing request to SignPath using their official GitHub Action. SignPath verifies that the request originates from this repository’s trusted build system before signing and then returns the signed files to the workflow for inclusion in the release. See `,-1),E(r,{to:`/docs/code-signing`},{default:N(()=>[...t[1]||=[w(`Code signing`,-1)]]),_:1}),t[5]||=w(` for implementation details.`,-1)])])}}},bs=e({default:()=>ws,nav_title:()=>Cs,title:()=>Ss}),xs={class:`markdown-body`},Ss=`Privacy policy`,Cs=`Privacy policy`,ws={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Privacy policy`,nav_title:`Privacy policy`}}),(e,t)=>(z(),v(`div`,xs,[...t[0]||=[b(`p`,null,`RAWeb itself does not collect telemetry, analytics, or usage data from installations.`,-1)]]))}},Ts=e({default:()=>ks,nav_title:()=>Os,title:()=>Ds}),Es={class:`markdown-body`},Ds=`Inject custom content into RAWeb`,Os=`Content injection`,ks={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Inject custom content into RAWeb`,nav_title:`Content injection`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`CodeBlock`);return z(),v(`div`,Es,[t[1]||=b(`p`,null,[w(`RAWeb allows administrators to inject custom CSS and JavaScript into the web application by placing files in the `),b(`code`,null,`App_Data/inject`),w(` folder of the RAWeb server installation. Any static file placed in this folder will be served by RAWeb, and specific files can be used to customize the appearance and behavior of the web application.`)],-1),E(n,{title:`Unsupported feature`,severity:`caution`},{default:N(()=>[...t[0]||=[w(` Custom content injection is made available for advanced users and administrators as a way to test potential new features for RAWeb or implement customizations that are not otherwise provided by RAWeb. It is not officially supported and may break in future releases. Use at your own risk. `,-1)]]),_:1}),t[2]||=f(`<p>To inject custom content, create the following files in the <code>App_Data/inject</code> folder:</p><ul><li><code>index.css</code>: This file can contain custom CSS styles that will be applied to the RAWeb web application.</li><li><code>index.js</code>: This file can contain custom JavaScript code that will be executed in the context of the RAWeb web application.</li></ul><p>Once these files are placed in the <code>App_Data/inject</code> folder, RAWeb will automatically include them in the web application. This allows administrators to customize the appearance and behavior of RAWeb to better fit their organization’s needs.</p><p>For example, you could use <code>index.css</code> to change the color scheme of the RAWeb interface, or use <code>index.js</code> to add custom functionality such as additional logging or user interface enhancements.</p><h3>Jump to an example</h3><ul><li><a href="docs/custom-content/#ex-hide-wiki-button">Hide the wiki button from the navigation bar</a></li><li><a href="docs/custom-content/#ex-accent-color">Use iris spring accent color</a></li><li><a href="docs/custom-content/#ex-analytics">Add Google Analytics tracking</a></li><li><a href="docs/custom-content/#ex-titlebar-logo">Replace the titlebar logo</a></li><li><a href="docs/custom-content/#ex-filestore">Add a list of files and links that change based on user permissions</a></li></ul><h2 id="ex-hide-wiki-button">Example: Hide the wiki button from the navigation bar</h2><p>To hide the “Docs” button from the navigation bar, you can create an <code>index.css</code> file in the <code>App_Data/inject</code> folder with the following content:</p>`,8),E(r,{class:`language-css`,code:`.nav-rail a[data-id='wiki'] {
  display: none;
}
`}),t[3]||=b(`p`,null,[w(`This CSS rule targets the anchor element that links to the documentation page and sets its display property to `),b(`code`,null,`none`),w(`, effectively hiding it from view.`)],-1),t[4]||=b(`h2`,{id:`ex-accent-color`},`Example: Use iris spring accent color`,-1),t[5]||=b(`p`,null,[w(`To change the accent color of RAWeb to match the iris spring theme, create an `),b(`code`,null,`index.css`),w(` file in the `),b(`code`,null,`App_Data/inject`),w(` folder with the following content:`)],-1),E(r,{class:`language-css`,code:`@media (prefers-color-scheme: light) {
  :root {
    --wui-accent-default: hsl(265, 40%, 43%);
    --wui-accent-secondary: hsl(265, 33%, 48%);
    --wui-accent-tertiary: hsl(266, 29%, 53%);
    --wui-accent-selected-text-background: hsl(265, 37%, 48%);
    --wui-accent-text-primary: hsl(259, 50%, 31%);
    --wui-accent-text-secondary: hsl(255, 71%, 19%);
    --wui-accent-text-tertiary: hsl(265, 40%, 43%);
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --wui-accent-default: hsl(272, 39%, 72%);
    --wui-accent-secondary: hsl(272, 29%, 66%);
    --wui-accent-tertiary: hsl(272, 22%, 60%);
    --wui-accent-selected-text-background: hsl(265, 37%, 48%);
    --wui-accent-text-primary: hsl(282, 53%, 87%);
    --wui-accent-text-secondary: hsl(282, 53%, 87%);
    --wui-accent-text-tertiary: hsl(272, 39%, 72%);
  }
}
`}),t[6]||=b(`h2`,{id:`ex-analytics`},`Example: Add Google Analytics tracking`,-1),t[7]||=b(`p`,null,[w(`To add Google Analytics tracking to RAWeb, create an `),b(`code`,null,`index.js`),w(` file in the `),b(`code`,null,`App_Data/inject`),w(` folder with the following content, replacing `),b(`code`,null,`G-XXXXXXXXXX`),w(` with your actual Google Analytics tag ID:`)],-1),E(r,{class:`language-javascript`,code:`/**
 * Inject Google Analytics tracking script
 * @param {string} tag - The Google Analytics tag ID
 */
function injectGoogleAnalytics(tag) {
  if (!tag) {
    console.error('Google Analytics tag ID is not provided.');
    alert('Google Analytics tag ID is not provided.');
    return;
  }

  // create and inject the gtag script
  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = \`https://www.googletagmanager.com/gtag/js?id=\${tag}\`;
  document.head.appendChild(gtagScript);

  // initialize dataLayer and gtag function
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', tag);
}

injectGoogleAnalytics('G-XXXXXXXXXX');
`}),t[8]||=b(`h2`,{id:`ex-titlebar-logo`},`Example: Replace the titlebar logo`,-1),t[9]||=b(`p`,null,[w(`To replace the RAWeb logo in the titlebar with a custom logo, create an `),b(`code`,null,`index.css`),w(` file in the `),b(`code`,null,`App_Data/inject`),w(` folder with the following content, replacing the URL with the path to your custom logo image. If you need to store the logo image on the server, you can place it in the `),b(`code`,null,`App_Data/inject/public`),w(` folder and reference it as `),b(`code`,null,`url("public/your-logo-file-name.extension")`),w(`.`)],-1),E(r,{class:`language-css`,code:`:root {
  --logo-url: url('public/custom-icon.svg');
}

/* replace header logo */
.app-header .left img.logo {
  content: var(--logo-url);
}

/* replace splash screen logo */
:where(svg.root-splash-app-logo, svg.splash-app-logo) > * {
  display: none;
}
:where(svg.root-splash-app-logo, svg.splash-app-logo) {
  background-image: var(--logo-url);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}
`}),t[10]||=f(`<h2 id="ex-filestore">Example: Add a list of files and links that change based on user permissions</h2><p>To add a page that shows a list of files and links that change based on user permissions, you can create an <code>index.js</code> file in the <code>App_Data/inject</code> folder with the following code snippet.</p><p>This example uses RAWeb’s component library and router to create a new page at the <code>/filestore</code> route and adds a link to that page in the navigation rail. It uses the same header, filter &amp; search UI, grid item components, and right-click context menu that are used in the built-in <strong>Apps</strong> and <strong>Devices</strong> pages to ensure a consistent user experience.</p><p>The files and links shown on the page are fetched from the filestore API endpoint (<code>/api/inject/list-files</code>) that lists files from the <strong>App_Data/inject/filestore</strong> folder on the server. You can customize the files shown to different users by controlling Windows file system permissions on the <strong>filestore</strong> folder and its contents.</p>`,4),E(r,{class:`language-javascript`,code:`window.addEventListener('RAWebReady', async ({ detail: raweb }) => {
  // Add a new route for out custom page.
  const FilesAndShortcuts = createFilesAndShortcutsPageComponent(raweb);
  raweb.router.addRoute({
    path: '/filestore',
    component: FilesAndShortcuts,
  });

  // Re-evaluate the current route to ensure the new route is recognized if we're already on the page
  raweb.router.replace(raweb.router.currentRoute.value.fullPath);
});

window.addEventListener('RAWebAppMounted', async ({ detail: raweb }) => {
  // Inject a link in the navigation rail
  const navRailAppsElement = document.querySelector(".nav-rail > nav > ul > li[data-id='apps']");
  if (navRailAppsElement) {
    const container = document.createElement('li');
    const Component = createFilesAndShortcutsNavRailLinkComponent(raweb);
    const subApp = raweb.vue.createApp(Component);
    subApp.use(raweb.router);
    subApp.mount(container);
    navRailAppsElement.after(container);
  }
});

function createFilesAndShortcutsPageComponent(raweb) {
  const {
    createHeaderActionModelRefs,
    GenericCard,
    GenericResourceSection,
    HeaderActions,
    ResourceGrid,
    ResourcesPageContextMenu,
    ResourcesStatusBar,
    TextBlock,
  } = raweb.components;
  const { h, ref, computed, Fragment, Teleport } = raweb.vue;
  const { useCoreDataStore, usePopupWindow } = raweb.stores;

  // formats a size in bytes like "183.3 KiB" (a file that is not empty is at least 1 KiB)
  function formatFileSize(bytes) {
    const units = ['KiB', 'MiB', 'GiB'];
    let value = bytes / 1024;
    let unitIndex = 0;
    while (value >= 1024 && unitIndex < units.length - 1) {
      value /= 1024;
      unitIndex++;
    }
    if (bytes > 0) {
      value = Math.max(value, 1);
    }
    return \`\${new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(value)} \${units[unitIndex]}\`;
  }

  return {
    setup() {
      const {
        mode, // the view mode (list, card, etc)
        sortName, // Name, Date modified, Type, or Size (the details view's column headers change this)
        sortOrder, // asc or desc
        query, // the search query
      } = createHeaderActionModelRefs({
        defaults: { mode: 'tile' },
        persist: 'files', // preferences for this page will be stored under "files" key in localStorage
      });

      const coreAppData = useCoreDataStore();
      const { openWindow } = usePopupWindow();

      // fetch a list of files from the server and store in state
      const files = ref([]);
      const fetchError = ref(null);
      const fetching = ref(true);
      function fetchFiles() {
        fetching.value = true;
        fetchError.value = null;
        return fetch(coreAppData.iisBase + 'api/inject/list-files')
          .then((res) => res.json())
          .then((data) => {
            files.value = data;
          })
          .catch((error) => {
            fetchError.value = 'Failed to fetch files';
            console.error('Error fetching files:', error);
          })
          .finally(() => {
            fetching.value = false;
          });
      }
      fetchFiles();

      // adjusted list of files based on the current sort and search query
      const sortedAndFilteredFiles = computed(() => {
        let result = [...files.value];
        if (query.value) {
          const lowerQuery = query.value.toLowerCase();
          result = result.filter(
            (file) =>
              file.name.toLowerCase().includes(lowerQuery) || file.fileType.toLowerCase().includes(lowerQuery)
          );
        }
        if (sortName.value === 'Name' || sortName.value === '') {
          result.sort((a, b) => {
            const aValue = a.name || '';
            const bValue = b.name || '';
            if (aValue < bValue) return sortOrder.value === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder.value === 'asc' ? 1 : -1;
            return 0;
          });
        }
        if (sortName.value === 'Date modified') {
          result.sort((a, b) => {
            const aValue = new Date(a.dateModified).getTime();
            const bValue = new Date(b.dateModified).getTime();
            if (aValue < bValue) return sortOrder.value === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder.value === 'asc' ? 1 : -1;
            return 0;
          });
        }
        if (sortName.value === 'Type') {
          result.sort((a, b) => {
            const aValue = a.fileType || '';
            const bValue = b.fileType || '';
            if (aValue < bValue) return sortOrder.value === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder.value === 'asc' ? 1 : -1;
            return 0;
          });
        }
        if (sortName.value === 'Size') {
          result.sort((a, b) => {
            // shortcuts to links have no size
            const aValue = typeof a.size === 'number' ? a.size : 0;
            const bValue = typeof b.size === 'number' ? b.size : 0;
            if (aValue < bValue) return sortOrder.value === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortOrder.value === 'asc' ? 1 : -1;
            return 0;
          });
        }
        return result;
      });

      return {
        mode,
        sortName,
        sortOrder,
        query,
        openWindow,
        fetchFiles,
        files: {
          data: sortedAndFilteredFiles,
          loading: fetching,
          error: fetchError,
        },
      };
    },
    render() {
      return h(Fragment, [
        h('div', { style: { userSelect: 'none' } }, [
          h(TextBlock, { variant: 'title', tag: 'h1' }, () => 'Files & shortcuts'),
          h(HeaderActions, {
            mode: this.mode,
            'onUpdate:mode': (val) => (this.mode = val),
            sortName: this.sortName,
            'onUpdate:sortName': (val) => (this.sortName = val),
            sortOrder: this.sortOrder,
            'onUpdate:sortOrder': (val) => (this.sortOrder = val),
            query: this.query,
            'onUpdate:query': (val) => (this.query = val),
            searchPlaceholder: 'Search files and shortcuts',
          }),
        ]),

        this.files.loading.value
          ? h(TextBlock, { style: { display: 'block', margin: '24px 0' } }, () => 'Loading files...')
          : this.files.error.value
            ? h(
                TextBlock,
                {
                  style: {
                    display: 'block',
                    margin: '24px 0',
                    color: 'var(--color-error)',
                  },
                },
                () => this.files.error.value
              )
            : h(
                ResourceGrid,
                {
                  mode: this.mode,
                  // When details view is selected, the resource grid shows as a table.
                  // The columns appear after the default name column.
                  // Right-clicking the column headers lets users choose which columns are visible.
                  columns: [
                    {
                      key: 'dateModified',
                      label: 'Date modified',
                      width: '170px',
                      sortKey: 'Date modified',
                      hiddenByDefault: false,
                    },
                    {
                      key: 'type',
                      label: 'Type',
                      width: 'minmax(120px, 190px)',
                      sortKey: 'Type',
                      hiddenByDefault: false,
                    },
                    {
                      key: 'size',
                      label: 'Size',
                      width: '90px',
                      sortKey: 'Size', // lets the column header and the Sort by menu sort by size
                      hiddenByDefault: false,
                    },
                  ],
                  // the columns that the user shows or hides are stored under this key in localStorage
                  persist: 'files',
                  sortName: this.sortName,
                  'onUpdate:sortName': (val) => (this.sortName = val),
                  sortOrder: this.sortOrder,
                  'onUpdate:sortOrder': (val) => (this.sortOrder = val),
                  style: this.mode === 'details' ? undefined : { paddingBottom: '36px' },
                },
                () =>
                  h(GenericResourceSection, null, () =>
                    this.files.data.value?.map((file) => {
                      const isExternal = file.url.startsWith('http://') || file.url.startsWith('https://');
                      const isDetails = this.mode === 'details';

                      return h(
                        'a',
                        {
                          href: file.url,
                          target: isExternal ? '_blank' : '_self',
                          // in the details view, the row is what gets focus (the link just wraps it)
                          tabindex: isDetails ? -1 : undefined,
                          style: {
                            textDecoration: 'none',
                            borderRadius: 'var(--wui-control-corner-radius)',
                            // a table row must be a direct child of the table
                            display: isDetails ? 'contents' : undefined,
                          },
                          onclick: (evt) => {
                            if (!isExternal) {
                              evt.preventDefault();
                              this.openWindow(file.url, file.name, 'width=1200,height=1000,menubar=0,status=0');
                            }
                          },
                        },
                        h(GenericCard, {
                          mode: this.mode,
                          title: file.name,
                          caption: file.fileType,
                          // the values for the columns of the resource grid (by column key)
                          details: {
                            dateModified: new Date(file.dateModified).toLocaleString(undefined, {
                              dateStyle: 'short',
                              timeStyle: 'short',
                            }),
                            type: file.fileType,
                            // shortcuts to links have no size
                            size: typeof file.size === 'number' ? formatFileSize(file.size) : '',
                          },
                          icon: file.icon,
                          style: isDetails ? undefined : { height: '100%' },
                          // pressing Enter or Space on the focused row follows the link
                          onKeydown: isDetails
                            ? (evt) => {
                                if (evt.key === 'Enter' || evt.key === ' ') {
                                  evt.preventDefault();
                                  evt.currentTarget.closest('a')?.click();
                                }
                              }
                            : undefined,
                        })
                      );
                    })
                  )
              ),

        // Add a status bar at the bottom of the page. It shows the number of items on the left
        // and a button for each listed view on the right. Pages can register other content for the
        // status bar by teleporting it to #status-bar-start (left) or #status-bar-end (right).
        h(ResourcesStatusBar, {
          mode: this.mode,
          'onUpdate:mode': (val) => (this.mode = val),
          itemCount: this.files.data.value.length,
          modes: ['details', 'tile'],
        }),

        // Add a right-click context menu for the whole page area (including the padding).
        h(Teleport, { to: '#page-context-menu', defer: true }, [
          h(ResourcesPageContextMenu, {
            resourceTypes: [],
            refreshWorkspace: this.fetchFiles, // the refresh item reloads the list of files
            refreshLabel: 'Refresh files', // replaces the default "Refresh workspace" text
            mode: this.mode,
            'onUpdate:mode': (val) => (this.mode = val),
            sortName: this.sortName,
            'onUpdate:sortName': (val) => (this.sortName = val),
            sortOrder: this.sortOrder,
            'onUpdate:sortOrder': (val) => (this.sortOrder = val),
          }),
        ]),
      ]);
    },
  };
}

function createFilesAndShortcutsNavRailLinkComponent(raweb) {
  const { RailButton, RouterLink, AnimatedNavigationItemIndicator } = raweb.components;
  const { h } = raweb.vue;
  const { useNavigationRailStore } = raweb.stores;

  return {
    render() {
      return h(
        RouterLink,
        {
          to: '/filestore',
          custom: true,
        },

        ({ href, isActive, navigate }) =>
          h(
            AnimatedNavigationItemIndicator.Selectable,
            {
              selected: isActive,
              indicatorSize: 24,
              trackHandle: useNavigationRailStore().trackHandle,
            },
            () =>
              h(
                RailButton,
                {
                  href,
                  active: isActive,
                  onClick: navigate,
                },
                {
                  icon: () =>
                    h(
                      'svg',
                      {
                        width: '24',
                        height: '24',
                        fill: 'none',
                        viewBox: '0 0 24 24',
                        xmlns: 'http://www.w3.org/2000/svg',
                      },
                      h('path', {
                        d: 'M12.04 6.017a4.75 4.75 0 1 0 .335-.012h-.01a1.35 1.35 0 0 0-.326.012Zm-1.622 1.835c-.226.677-.368 1.506-.407 2.398h-1.1a3.5 3.5 0 0 1 1.507-2.398Zm-.374 3.898a8.43 8.43 0 0 0 .379 1.91 3.507 3.507 0 0 1-1.405-1.91h1.026Zm3.966 2.1.003-.008c.22-.587.373-1.306.443-2.092h1.276a3.51 3.51 0 0 1-1.722 2.1Zm-1.061-2.1c-.065.618-.187 1.154-.34 1.565-.118.313-.24.514-.336.623a.914.914 0 0 1-.023.025.914.914 0 0 1-.023-.025c-.097-.11-.218-.31-.335-.623-.154-.41-.276-.947-.341-1.565h1.398Zm.039-1.5h-1.476c.042-.828.185-1.547.38-2.065.117-.313.238-.514.335-.623a.79.79 0 0 1 .023-.025.79.79 0 0 1 .023.025c.097.11.218.31.335.623.195.518.338 1.237.38 2.065Zm1.501 0c-.043-.978-.21-1.88-.475-2.588a3.503 3.503 0 0 1 1.825 2.588h-1.35Zm-2.182-2.76-.004.002.004-.003Zm-.113 0 .003.002a.014.014 0 0 0-.004-.003l.001.001Z',
                        fill: 'currentColor',
                      }),
                      h('path', {
                        d: 'M6.5 2A2.5 2.5 0 0 0 4 4.5v15A2.5 2.5 0 0 0 6.5 22h13.25a.75.75 0 0 0 0-1.5H6.5a1 1 0 0 1-1-1h14.25a.75.75 0 0 0 .75-.75V4.5A2.5 2.5 0 0 0 18 2H6.5ZM19 4.5V18H5.5V4.5a1 1 0 0 1 1-1H18a1 1 0 0 1 1 1Z',
                        fill: 'currentColor',
                      })
                    ),
                  'icon-active': () =>
                    h(
                      'svg',
                      {
                        width: '24',
                        height: '24',
                        fill: 'none',
                        viewBox: '0 0 24 24',
                        xmlns: 'http://www.w3.org/2000/svg',
                      },
                      h('path', {
                        d: 'M12.04 6.017a4.75 4.75 0 1 0 .335-.012h-.01a1.35 1.35 0 0 0-.326.012Zm-1.622 1.835c-.226.677-.368 1.506-.407 2.398h-1.1a3.5 3.5 0 0 1 1.507-2.398Zm-.374 3.898a8.43 8.43 0 0 0 .379 1.91 3.507 3.507 0 0 1-1.405-1.91h1.026Zm3.966 2.1.003-.008c.22-.587.373-1.306.443-2.092h1.276a3.51 3.51 0 0 1-1.722 2.1Zm-1.061-2.1c-.065.618-.187 1.154-.34 1.565-.118.313-.24.514-.336.623a.914.914 0 0 1-.023.025.914.914 0 0 1-.023-.025c-.097-.11-.218-.31-.335-.623-.154-.41-.276-.947-.341-1.565h1.398Zm.039-1.5h-1.476c.042-.828.185-1.547.38-2.065.117-.313.238-.514.335-.623a.79.79 0 0 1 .023-.025.79.79 0 0 1 .023.025c.097.11.218.31.335.623.195.518.338 1.237.38 2.065Zm1.501 0c-.043-.978-.21-1.88-.475-2.588a3.503 3.503 0 0 1 1.825 2.588h-1.35Zm-2.182-2.76-.004.002.004-.003Zm-.113 0 .003.002a.014.014 0 0 0-.004-.003l.001.001Z',
                        fill: 'currentColor',
                      }),
                      h('path', {
                        d: 'M6.5 2A2.5 2.5 0 0 0 4 4.5v15A2.5 2.5 0 0 0 6.5 22h13.25a.75.75 0 0 0 0-1.5H6.5a1 1 0 0 1-1-1h14.25a.75.75 0 0 0 .75-.75V4.5A2.5 2.5 0 0 0 18 2H6.5ZM19 4.5V18H5.5V4.5a1 1 0 0 1 1-1H18a1 1 0 0 1 1 1Z',
                        fill: 'currentColor',
                      })
                    ),
                  default: () => 'Files & shortcuts',
                }
              )
          )
      );
    },
  };
}
`})])}}},As=e({default:()=>Ns,title:()=>Ms}),js={class:`markdown-body`},Ms=`Links in documentation`,Ns={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Links in documentation`}}),(e,t)=>{let n=Q(`CodeBlock`);return z(),v(`div`,js,[t[0]||=b(`p`,null,`When referencing other documentation pages, use relative links to the other page’s index.md file. For example, to link to the connection methods page from this page, use a relative link to the connection methods page’s index.md file like this:`,-1),E(n,{code:`[Connection methods for accessing remote resources](/docs/connection-methods/)
`}),t[1]||=b(`p`,null,`Always start and end links to other documentation pages with a slash (/) to ensure the link works correctly in both development and production environments.`,-1),t[2]||=b(`h2`,null,`Anchors`,-1),t[3]||=b(`p`,null,`When possible, link to specific sections of other documentation pages using anchors. For example, to link to the section about downloading an RDP file on the connection methods page, use the following link:`,-1),E(n,{code:`[Download an RDP file](/docs/connection-methods/#download-an-rdp-file)
`}),t[4]||=b(`p`,null,`Anchors may be added to any heading or paragraph by adding an HTML anchor tag with a unique ID in curly braces. For example:`,-1),E(n,{code:`### Download an RDP file {#download-an-rdp-file}
`})])}}},Ps=e({default:()=>Rs,nav_title:()=>Ls,title:()=>Is}),Fs={class:`markdown-body`},Is=`Including screenshots in documentation`,Ls=`Screenshots in documentation`,Rs={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Including screenshots in documentation`,nav_title:`Screenshots in documentation`}}),(e,t)=>(z(),v(`div`,Fs,[...t[0]||=[f(`<p>When it makes sense, include screenshots in the documentation. Screenshots can enhance the documentation by showing users what to expect when they follow the instructions. They can also help clarify instructions that may be confusing when described with text alone.</p><p>When including screenshots in documentation, keep the following guidelines in mind:</p><ul><li>When annotating, use 3-pixel wide red boxes.</li><li>Avoid using arrows or text annotations on screenshots.</li><li>Only include screenshots that are saved in 30% quality WEBP format to reduce file size while maintaining readability.</li><li>Use the <code>screenshot</code> CSS class on all screenshots to ensure consistent styling.</li><li>Specify alt text for accessibility.</li><li>Always specify a width. Never specify a height. RAWeb’s documentation site will automatically calculate the appropriate height to maintain the aspect ratio of the image and prevent content layout shifts as the image loads.</li><li>If a screenshot shows multiple steps, annotate them with numbered boxes. Outline the area that should be clicked with a 3px red box and place the number directly next to the box. Always start numbering at 1. Always use <strong>Cascadia Code</strong> font with size <strong>18</strong> and red font.</li></ul><p>We recommend using Paint.NET for editing and saving screenshots. Paint.NET is free and has built-in support for saving in WEBP format. To save a screenshot in Paint.NET as a 30% quality WEBP, follow these steps:</p><ol><li>Open the image in Paint.NET.</li><li>Click File &gt; Save As.</li><li>In the Save As dialog, select “WEBP (*.webp)” from the “Save as type” dropdown menu.</li><li>Click Save.</li><li>In the “Save Configuration” dialog that appears, set the “Quality” slider to 30 and click OK.</li></ol>`,5)]]))}},zs=e({default:()=>Us,nav_title:()=>Hs,title:()=>Vs}),Bs={class:`markdown-body`},Vs=`Setting up a development environment`,Hs=`Dev environment setup`,Us={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Setting up a development environment`,nav_title:`Dev environment setup`}}),(e,t)=>{let n=Q(`CodeBlock`),r=Q(`RouterLink`),i=Q(`InfoBar`);return z(),v(`div`,Bs,[t[5]||=f(`<p>RAWeb is a Windows-only application. Development requires a Windows machine because the backend is an ASP.NET Core web application that relies on Windows-specific APIs that cannot run on other platforms.</p><h2>Architecture overview</h2><p>RAWeb has two main parts:</p><ul><li><strong>Backend</strong> (<code>dotnet/RAWeb.Server/</code>): An ASP.NET Core web application that runs a Kestrel web server. Handles authentication, workspace feeds, resource management, and all API endpoints. Built with .NET SDK 10 targeting <code>net10.0-windows</code>.</li><li><strong>Frontend</strong> (<code>frontend/</code>): A Vue + Vite application. In development, the Vite dev server runs on <code>https://localhost:5174</code> and proxies API calls to the backend. In production, the frontend is compiled directly into <code>dotnet/RAWeb.Server/.raweb/client</code> and is then embedded directly into <code>raweb.exe</code>.</li></ul><p>During development, you run both simultaneously: the Vite dev server delivers the UI with hot module replacement, and IIS Express hosts the .NET backend.</p><h2>Prerequisites</h2><h3>Visual Studio Code</h3><p>Download and install <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">Visual Studio Code</a>. The repository includes a <code>.code-workspace</code> file that configures VS Code for this project, including tasks that start the backend and frontend automatically.</p><p>Recommended extensions:</p><ul><li><strong>C# Dev Kit</strong> (<code>ms-dotnettools.csdevkit</code>): IntelliSense, debugging, and project support for the .NET backend</li><li><strong>Vue - Official</strong> (<code>vue.volar</code>): Vue language features and TypeScript support for the frontend</li></ul><h3>.NET SDK 10</h3><p>RAWeb has pinned a specific version of the .NET SDK 10 for development, as specified in the <code>sdk.version</code> field of <code>global.json</code> at the root of the repository. The project will not build with other versions of the SDK. To install the correct version of the SDK, run the following command in PowerShell from the root of the repository:</p>`,12),E(n,{class:`language-powershell`,code:`# read the pinned SDK version
$sdkVersion = (Get-Content .\\global.json -Raw | ConvertFrom-Json).sdk.version

# use the official Microsoft install script to
# download and install the pinned SDK version for the current user
Invoke-WebRequest -Uri https://dot.net/v1/dotnet-install.ps1 -OutFile "$env:TEMP\\dotnet-install.ps1"
& "$env:TEMP\\dotnet-install.ps1" -Version $sdkVersion
`}),t[6]||=b(`p`,null,[w(`To verify the installation, run `),b(`code`,null,`dotnet --list-sdks`),w(`. At least one SDK matching the version in `),b(`code`,null,`global.json`),w(` should appear in the output.`)],-1),t[7]||=b(`p`,null,`The SDK provides MSBuild, which is used to compile the .NET projects.`,-1),E(i,null,{default:N(()=>[b(`p`,null,[t[1]||=w(`RAWeb’s Kestrel server can run behind Full IIS to more accurately mirror a production environment. See the `,-1),E(r,{to:`/docs/installation/#manual-installation-in-iis`},{default:N(()=>[...t[0]||=[w(`manual installation instructions`,-1)]]),_:1}),t[2]||=w(` for details on enabling and configuring full IIS.`,-1)])]),_:1}),t[8]||=b(`h2`,null,`Cloning and opening the repository`,-1),E(n,{code:`git clone https://github.com/kimmknight/raweb.git
`}),t[9]||=b(`p`,null,`Open the repository in VS Code using the included workspace file:`,-1),E(n,{code:`code raweb.code-workspace
`}),E(i,null,{default:N(()=>[...t[3]||=[b(`p`,null,[w(`Always open the `),b(`strong`,null,`workspace file`),w(` (`),b(`code`,null,`raweb.code-workspace`),w(`) rather than the folder directly. The workspace file configures multiple root folders, sets up the terminal PATH for the bundled Node.js and pnpm binaries, and applies VS Code settings for this project.`)],-1)]]),_:1}),t[10]||=f(`<h2>Workspace folders</h2><p>The workspace defines seven root folders displayed in the VS Code Explorer:</p><table><thead><tr><th>Label</th><th>Path</th><th>Purpose</th></tr></thead><tbody><tr><td><strong>Repository</strong></td><td><code>.</code></td><td>The repo root (<code>RAWeb.slnx</code>, <code>setup.ps1</code>, etc.)</td></tr><tr><td><strong>Frontend</strong></td><td><code>frontend/</code></td><td>The Vue + Vite application</td></tr><tr><td><strong>Workers » Install</strong></td><td><code>workers/raweb-install-worker/</code></td><td>The install worker service</td></tr><tr><td><strong>E2W » Android</strong></td><td><code>.github/actions/test-android-windows-app/</code></td><td>The workflow that confirms RAWeb works with Windows App on Android</td></tr><tr><td><strong>Backend</strong></td><td><code>dotnet/RAWeb.Server/</code></td><td>The ASP.NET Core web application root</td></tr><tr><td><strong>Backend » Management</strong></td><td><code>dotnet/RAWeb.Server.Management/</code></td><td>The management API project</td></tr><tr><td><strong>Backend » Management » Service</strong></td><td><code>dotnet/RAWeb.Server.Management.ServiceHost/</code></td><td>The Windows service host</td></tr><tr><td><strong>Backend » Utilities</strong></td><td><code>dotnet/RAWeb.Server.Utilities/</code></td><td>Shared utility library</td></tr></tbody></table><h2>VS Code tasks</h2><p>Each of the <strong>Backend</strong> and <strong>Frontend</strong> workspace folders contains a <code>tasks.json</code> with tasks that start automatically when the folder is opened. When you open the workspace for the first time, VS Code may ask whether you want to allow the tasks to run; click <strong>Allow</strong> to proceed.</p><h3>Backend tasks</h3><p>The <strong>Backend</strong> folder (<code>dotnet/RAWeb.Server/</code>) defines a single background task that runs on folder open:</p><ul><li><p><strong>Build</strong>: runs <code>dotnet watch build</code> in debug configuration, recompiling the .NET solution whenever a C# source file changes</p></li><li><p><strong>Server</strong>: runs <code>dotnet watch run</code>, which re-builds the .NET project every time a change is made, and it hosts a Kestrel server on port 5135 that the frontend development server will proxy.</p></li></ul><h3>Frontend task</h3><p>The <strong>Frontend</strong> folder (<code>frontend/</code>) defines a single background task that runs on folder open:</p><ul><li><strong>Web App</strong>: installs frontend dependencies with <code>pnpm install</code> and then starts the Vite dev server</li></ul><h2>Starting the development environment</h2><p>Opening the workspace starts everything automatically:</p><ol><li>VS Code opens all seven workspace folders.</li><li>The <strong>Backend</strong> folder triggers the <strong>Server</strong> task, which builds the .NET solution and starts Kestrel on <code>http://localhost:5135</code>.</li><li>The <strong>Frontend</strong> folder triggers the <strong>Web App</strong> task, which installs dependencies and starts the Vite dev server on <code>https://localhost:5174</code>.</li><li>Open <code>https://localhost:5174/</code> in your browser.</li></ol><p>On the first visit, you will see a certificate warning. Vite generates a self-signed certificate automatically on first run and caches it under <code>frontend/certs/</code>. Proceed past the warning.</p><p>If a task did not start, you can run it manually from the Command Palette (Ctrl+Shift+P) by choosing <strong>Tasks: Run Task</strong> and selecting the task by name.</p><h2>What the dev server does</h2><ul><li>Serves all Vue and TypeScript source files with hot module replacement. Changes appear in the browser without a full page reload.</li><li>Proxies the following paths to the backend: <code>/api/*</code>, <code>/webfeed.aspx</code>, <code>/RDWebService.asmx</code>, <code>/auth/login.aspx</code>, <code>/inject/*</code>, and <code>/guacd-tunnel</code>.</li><li>Generates the Pagefind documentation search index on startup and regenerates it whenever a <code>.md</code> file changes.</li></ul><h2>Typical development workflow</h2><h3>Frontend-only changes</h3><p>Changes to Vue components, TypeScript, CSS, and Markdown docs do not require any manual steps. The <code>dotnet watch build</code> task and the Vite dev server handle reloading automatically – edit a file and the browser updates instantly.</p><h3>Backend changes</h3><p>The <strong>Server</strong> task uses <code>dotnet watch run</code>, so the .NET solution recompiles automatically when you save a C# file. The <code>run</code> portion of the task restarts the Kestrel server automatically once the build finishes.</p><h3>Test Windows App on Android</h3><p>To test that RAWeb’s workspace feeds work with the Windows App on Android, run:</p>`,25),E(n,{code:`gh act -j test-android-windows-app
`}),E(i,null,{default:N(()=>[...t[4]||=[b(`p`,null,[w(`You may need to install the `),b(`a`,{href:`https://cli.github.com/`,target:`_blank`,rel:`noopener noreferrer`},`GitHub CLI`),w(` and `),b(`a`,{href:`https://nektosact.com/installation/gh.html`,target:`_blank`,rel:`noopener noreferrer`},`nektos/act`),w(` to run this command.`)],-1)]]),_:1}),t[11]||=b(`p`,null,`This will download the Android SDK, build raweb.exe, start raweb.exe, start an android emulator, and use Appium to simulate actions on the Android device.`,-1),t[12]||=b(`p`,null,`Simulated actions include:`,-1),t[13]||=b(`ul`,null,[b(`li`,null,`installing a certificate authority that matches the one used by the raweb.exe server`),b(`li`,null,`installing the Windows App`),b(`li`,null,`adding a workspace in the Windows App`),b(`li`,null,`confirming that the expected resources are loaded into the app`)],-1),t[14]||=b(`h2`,null,`Project structure reference`,-1),E(n,{code:`raweb/
├── raweb.code-workspace       # VS Code multi-root workspace file
├── RAWeb.slnx                 # .NET solution (all four projects)
├── setup.ps1                  # Production installation script
├── frontend/
│   ├── .vscode/tasks.json     # Frontend tasks (Web App)
│   ├── bin/                   # Bundled node.exe and pnpm.exe
│   ├── build.ps1              # Installs deps and builds the frontend
│   ├── build.proj             # MSBuild wrapper that calls build.ps1
│   ├── dev.mjs                # Custom Vite dev server entry point
│   ├── vite.config.ts         # Vite config (proxy, plugins, build)
│   ├── lib/                   # Vue source code
│   │   ├── components/        # Shared UI components
│   │   ├── pages/             # Route-level page components
│   │   ├── utils/             # Utility functions and composables
│   │   ├── stores/            # Pinia state stores
│   │   └── assets/            # Icons, images, CSS
│   ├── docs/                  # Documentation Markdown pages
│   └── certs/                 # Auto-generated dev TLS certificates (gitignored)
└── dotnet/
    ├── RAWeb.Server/           # ASP.NET web application root
    │   ├── .vscode/tasks.json  # Backend tasks (Build, IIS, Build + Start IIS Express)
    │   ├── web.config
    │   ├── Global.asax
    │   ├── App_Data/           # App settings, resources, policies (not committed)
    │   └── .raweb/             # Build output (gitignored)
    │       ├── client/         # Frontend build output (production only)
    │       └── server/         # MSBuild output served by Kestrel
    │           └── App_Data/   # App settings and resources used by RAWeb when developing
    ├── RAWeb.Server.Management/
    ├── RAWeb.Server.Management.ServiceHost/
    └── RAWeb.Server.Utilities/
`})])}}},Ws=e({default:()=>Js,nav_title:()=>qs,title:()=>Ks}),Gs={class:`markdown-body`},Ks=`Enabling deploy previews on your fork`,qs=`PR deploy previews`,Js={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Enabling deploy previews on your fork`,nav_title:`PR deploy previews`}}),(e,t)=>(z(),v(`div`,Gs,[...t[0]||=[f(`<p>When you open a pull request against RAWeb from a fork, a deployment status table will be inserted at the bottom of your PR description. The table can link to a live preview of the web app. The preview must be hosted on your own fork’s GitHub Pages.</p><p>If the deployment status table shows an error saying GitHub Pages is not enabled, follow these steps on your fork.</p><h2>1. Allow Actions to run on your fork</h2><p>GitHub disables Actions on forks by default.</p><ol><li>Open your fork on GitHub.</li><li>Go to the <strong>Actions</strong> tab.</li><li>Click <strong>I understand my workflows, go ahead and enable them</strong>.</li></ol><h2>2. Enable GitHub Pages</h2><ol><li>Go to <strong>Settings</strong> &gt; <strong>Pages</strong> on your fork.</li><li>Under <strong>Build and deployment</strong>, set <strong>Source</strong> to <strong>Deploy from a branch</strong>.</li><li>Push a commit to your branch or re-run the failed workflow so a <code>gh-pages</code> branch gets created.</li><li>Once <code>gh-pages</code> exists, set <strong>Branch</strong> to <code>gh-pages</code> and save.</li></ol><h2>3. Push again</h2><p>Push a new commit to your PR’s branch (or re-run the workflow). The next build will be published to <code>https://&lt;your-username&gt;.github.io/raweb/</code>. Your PR’s deployment status table will link to it once it is ready.</p>`,9)]]))}},Ys=e({default:()=>$s,nav_title:()=>Qs,title:()=>Zs}),Xs={class:`markdown-body`},Zs=`Testing Wake-on-LAN`,Qs=`Test Wake-on-LAN`,$s={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Testing Wake-on-LAN`,nav_title:`Test Wake-on-LAN`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,Xs,[t[14]||=b(`p`,null,`RAWeb cannot confirm that a device woke up. A device that is asleep or powered off does not send anything back, so a success message only means that RAWeb sent the magic packet onto the network. To confirm that Wake-on-LAN works, you must either wake a real device or watch for the magic packet with a monitoring tool.`,-1),t[15]||=b(`h2`,null,`Wake a real device`,-1),b(`ol`,null,[b(`li`,null,[t[1]||=w(`Configure a device for Wake-on-LAN. See `,-1),E(n,{to:`/docs/publish-resources/#wake-on-lan`},{default:N(()=>[...t[0]||=[w(`Configure Wake-on-LAN`,-1)]]),_:1}),t[2]||=w(`.`,-1)]),t[3]||=b(`li`,null,`Shut down the device or put it to sleep.`,-1),t[4]||=b(`li`,null,[w(`In RAWeb, click the `),b(`strong`,null,`more options`),w(` button (•••) on the resource card and choose `),b(`strong`,null,`Wake up`),w(`.`)],-1),t[5]||=b(`li`,null,`Wait a minute or two for the device to finish starting up.`,-1)]),t[16]||=b(`p`,null,`This is the only test that covers every part of the feature. It is slow to repeat, because each attempt requires a shutdown and a startup, and it does not tell you which part failed when a device does not wake.`,-1),t[17]||=b(`h2`,null,`Watch for the magic packet`,-1),t[18]||=b(`p`,null,[b(`a`,{href:`https://www.depicus.com/wake-on-lan/wake-on-lan-monitor`,target:`_blank`,rel:`noopener noreferrer`},`Wake on LAN Monitor`),w(` from Depicus listens for magic packets and reports the MAC address in each packet that it receives. Use it to confirm that RAWeb sent a packet and that the packet contains the correct MAC address without shutting down a device.`)],-1),E(r,{severity:`caution`,title:`Change the UDP port`},{default:N(()=>[...t[6]||=[b(`p`,null,[w(`Wake on LAN Monitor listens on UDP port 4343 by default. RAWeb does not send magic packets to that port, so the monitor will not report anything until you change the port to `),b(`strong`,null,`9`),w(` or `),b(`strong`,null,`7`),w(`.`)],-1)]]),_:1}),t[19]||=f(`<ol><li>Download and run Wake on LAN Monitor on a device on the same subnet as the RAWeb server. You may run it on the RAWeb server itself.</li><li>Set the UDP port to <strong>9</strong>.</li><li>Start listening for packets.</li><li>In RAWeb, click the <strong>more options</strong> button (•••) on a resource card that has a MAC address configured and choose <strong>Wake up</strong>.</li><li>Confirm that the monitor reports a packet and that the MAC address in the packet matches the address configured for the resource.</li></ol>`,1),E(r,null,{default:N(()=>[...t[7]||=[b(`p`,null,[w(`Wake on LAN Monitor may report more than one packet for a single `),b(`strong`,null,`Wake up`),w(`. RAWeb sends the magic packet to several broadcast addresses, and a monitor on the same subnet may receive more than one of them.`)],-1)]]),_:1}),t[20]||=b(`h3`,null,`Confirm that the RAWeb server can reach a device`,-1),t[21]||=b(`p`,null,[w(`Administrators can use Wake on LAN Monitor to check whether the RAWeb server is able to reach a device’s network. Run the monitor on a device on the same network as the device you want to wake, and then choose `),b(`strong`,null,`Wake up`),w(` in RAWeb.`)],-1),t[22]||=b(`p`,null,`If the monitor reports the packet, the network path works, and any remaining problem is in the device’s firmware or network adapter settings. If the monitor does not report the packet, the packet is not reaching the network. This usually means that a router between the RAWeb server and the device does not forward broadcasts.`,-1),t[23]||=b(`h2`,null,`Create resources to use for testing`,-1),b(`p`,null,[t[9]||=w(`The `,-1),t[10]||=b(`strong`,null,`Wake up`,-1),t[11]||=w(` option only appears for managed file resources that have a MAC address configured. See `,-1),E(n,{to:`/docs/publish-resources/#wake-on-lan`},{default:N(()=>[...t[8]||=[w(`Configure Wake-on-LAN`,-1)]]),_:1}),t[12]||=w(` for instructions on how to configure one.`,-1)]),t[24]||=b(`p`,null,[w(`To test the terminal server picker, you need a resource that is published by more than one terminal server, with a MAC address configured for more than one of them. Create two managed file resources for the same RemoteApp whose RDP file contents are identical except for the `),b(`code`,null,`full address:s:`),w(` property. RAWeb omits that property when it calculates the resource ID for a RemoteApp, so both resources will have the same ID and will appear as a single resource with two terminal servers.`)],-1),E(r,{severity:`attention`},{default:N(()=>[...t[13]||=[b(`p`,null,`Resources are only combined when combined terminal servers mode is enabled, and only for RemoteApps. RAWeb includes the address when it calculates the resource ID for a desktop, so two desktop resources will always appear separately.`,-1)]]),_:1}),t[25]||=f(`<h2>Magic packet details</h2><p>A magic packet contains six <code>0xFF</code> bytes followed by the six-byte MAC address of the target device, repeated sixteen times. RAWeb builds the packet in <code>SendMagicPacket</code> in <code>dotnet/RAWeb.Server/src/api/resources/WakeDesktop.cs</code>.</p><p>RAWeb sends the packet over UDP to ports <strong>7</strong> and <strong>9</strong> at each of the following addresses:</p><ul><li>the limited broadcast address, <code>255.255.255.255</code>, and</li><li>the directed broadcast address of every active IPv4 network that the server is attached to, such as <code>192.168.1.255</code> for a server on <code>192.168.1.0/24</code>.</li></ul><p>RAWeb sends to every address because routers and virtual switches do not always forward the limited broadcast address, and a server with several network adapters may send it from the wrong adapter. Sending to a network’s directed broadcast address causes the packet to leave the adapter for that network. A device that is already awake ignores the additional packets.</p>`,5)])}}},ec=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/sign-in-password-expired-AcEGZZMI.webp`,tc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/change-password-dialog-DlcX4SJB.webp`,nc=e({default:()=>ac,title:()=>ic}),rc={class:`markdown-body`},ic=`Change your password`,ac={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Change your password`}}),(e,t)=>{let n=Q(`RouterLink`);return z(),v(`div`,rc,[b(`p`,null,[t[1]||=w(`If your administrator has enabled the `,-1),E(n,{to:`/docs/policies/change-password/`},{default:N(()=>[...t[0]||=[w(`change password feature`,-1)]]),_:1}),t[2]||=w(`, RAWeb will allow you to change your password directly through the web interface. This is especially useful if your password has expired and you are unable to sign in to RAWeb or connect to remote resources until you update your password.`,-1)]),t[3]||=b(`h2`,null,`Accessing the password change feature`,-1),t[4]||=b(`p`,null,`When the password change feature is enabled, you will see the password change option in the following locations:`,-1),t[5]||=b(`h3`,null,`Profile menu`,-1),t[6]||=b(`p`,null,`When you are signed in to the web interface, you can access the password change feature from the profile menu in the top-right corner of the RAWeb interface.`,-1),t[7]||=b(`ol`,null,[b(`li`,null,`Sign in to RAWeb.`),b(`li`,null,`Click your name in the top-right corner to open the profile menu.`),b(`li`,null,[w(`Click the `),b(`strong`,null,`Change a password`),w(` option to open the password change dialog.`)])],-1),t[8]||=b(`img`,{width:`260`,src:`data:image/webp;base64,UklGRgwHAABXRUJQVlA4WAoAAAAIAAAAAwEAdwAAVlA4IA4GAACwJgCdASoEAXgAPzGWvFKnJaMhJnXp+OYmCelu3V/svHbf+6ATtU5nQsXk1d3k48Z065wF64/Ze921GlWg1DyhrST6JBkErJ8pvXtBLEgZgpMyd4hCYDS6oBwhP0lwiCiwSu2PzG9v+YR2V4lsjuxg413JwewALYrIz2KmL728B24G8gJ02zVaPlsmrGSJehA3AKESV1Q79PIEwXB+GCNabSAgveqfx+//LCO8oHHChMJuaaCxLPm9dJKgfyny/oBnrbJJ6OvAoQC66u6E2pony+GE/7QLJlUABkKjRVIS8zAEsJbK2yy/USNuD2bz4JF/2rtOVC02ES3SxFbLbKi/W8B5ninpGNC4URpVaupHErSYE+02SUCyz71UOTpf5A0DujeNjBQ1bdGZ7EWM7Mfx/Gm3eZAVYCZaAdkRhwAA/vBDD6uO1nzSe9B2iHDTXGPDFbPr7a6X/3q1g0VouFFXkbF8qYAVe1xrMza22DS93DSjbtWgo85Qa893RZ+zRyMHRhRA/tkEr9K+cZGIoowpGUGdhVbqm4oNdTxKRrgchYlqxReHxwXbQK0R4525NCanN8iJOwQF9KGj8B62M9DoYOFvNO54isSIjNh++UNtk2k66YN8FlYgOyMBlv+i5hh3rkAsFjZCbl/glicIaeuQeGbS1Z21zOjLKlhapS4h2uPrJSe+JTWFi03D0oEUUhYWC4Wokk/fDX7MgGsMgS5JX6QU/U9uUhM3tep/0ND2pW9JvPNHOlf5IB0sndc1Ymf8ENmbp9wcz+9Hl7NWO0cZjPOVjP4OWmtdo1eQB0Lo09FOIHUOZeUl0zfFyddUTJem7vR4RqesXzL/21p8hzJnNz8+4UgVTGKjoF4Q9s15JJUADnKlKJmPBpYm3k72F2sDf3JJJ1sNHkO9LZ6AKmx1duoUUy0tzbf5+jLHa60Pm+pcgrCHZYWAcKjPYPoTJau88uekoDh/CV0IsByzYlwnW4wI1uSUQiv0SkSNzzXkxOrO3h3PqhCvjBY/x3ErAQFp1h90QkUvdhB4tKqlRVf4WI1eq9HI8wFCJtCctiN/dJzuwuS1Ox858q41tGmQPhQVEBrEXtJ/ioZc/W/TLJpSTVMNMxnnpB6ogQ+8ph7yf0RUZ18To4SHEEZvOYp/xPjbeSKt15XErxW0Qm/V2+YOxkwpUou93Hk5CifiVI8dpVGudORh7Bc/DkamyUSCsOZLW7Yk/uuKjnRpEG0fqhkD4PkVbC8nwTuxnJU9hC5LqEpZUIz+RcvnAHVUAjwp7aP1vZrEbQa96eYb2vGHI9gtnqvxHCvDASuQLvPpOSfZWwIAHzIez3DgMAyOu62mPXB9bzlTsrH3cpDf+KNEKk0GHvh/gsySlpeA1r7eN7vRLXfxI2XIqK1ZdzC3sP8xuAx/dWsrSs/6KP9mY8PH0jKLrOFfkiGJu1NfVpsMXV3aQNRDOtPcyN9HkGh2hWEdnGClA9Onlvcsi7jxIrVHmp1swGIolFn1GeGhNYsTt/3meJ2Gqt5++iCA3HVSpc1m0ThSAuWXcHTu9Zmt0Hgy9FRMSdqn6SC7iE8j4tPAxH4YHIwoSoR/GVd7BsWEwHD+W7qpyxq5GhFztH7q9sIrUOLq7YweLG0W3zr2FKj7Anr7bafviQV1cwgO2V8uaG81PV8LdFIHsBdXwCxKtp+q+GqKiQ1s4JN5HkFqywwBXHJaG66iyEP3bTDe8Mc0ffu7bP4P0/DtCcd9ExDHs1hs+1marD1195vBfyGt0dTlnlCSSMNRKtLOQR3vo10cSqqZ6jPuYeLy91Dd5390KJnBSayredFWfr0aNuAGKMAeqUTGbJ46lvPyoLg5/ZCebnn5gV/Cpvqe3gvoqJv+/Y6zKnjmwwhHjaxbNGgFENpn88lCV6vRUGqnoRMesxpzX0l9c9r8r3qUSyKyVNHXvqpssLQOeGrBs+wuajDVLPWEBD1smrkmEHM1nPRAtEGL0N6Mlb88aFDb/2cKShoRunSEKr4iHQXmceUn/nIB0vbkm1WIix7rl9vF1OHqdorAzLFaVK0AAABEtKGA0GPu8AAAAEVYSUbYAAAASUkqAAgAAAAGABIBAwABAAAAAQAAABoBBQABAAAAVgAAABsBBQABAAAAXgAAACgBAwABAAAAAgAAADEBAgARAAAAZgAAAGmHBAABAAAAeAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAABQAAkAcABAAAADAyMzABoAMAAQAAAAEAAAACoAQAAQAAAAQBAAADoAQAAQAAAHgAAAAFoAQAAQAAALoAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAA`,class:`screenshot`,height:`120`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[9]||=b(`h3`,null,`Sign in`,-1),t[10]||=b(`p`,null,`If your password has expired or an administrator has chosen to force a password change, you will be prompted to change your password directly from the sign-in screen.`,-1),t[11]||=b(`img`,{width:`504`,src:ec,class:`screenshot`,height:`518`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[12]||=b(`h2`,null,`Using the password change feature`,-1),t[13]||=b(`p`,null,[w(`To change your password, click the password change option from either of the locations mentioned above. You will be prompted to enter your current password and then enter and confirm your new password. After filling out the form, click the `),b(`strong`,null,`Submit`),w(` button to update your password.`)],-1),t[14]||=b(`img`,{width:`504`,src:tc,class:`screenshot`,height:`503`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1)])}}},oc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/sign-in-CCWLemIs.webp`,sc=e({default:()=>uc,title:()=>lc}),cc={class:`markdown-body`},lc=`Sign in to RAWeb`,uc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Sign in to RAWeb`}}),(e,t)=>{let n=Q(`InfoBar`);return z(),v(`div`,cc,[t[2]||=b(`p`,null,`To sign in to RAWeb, navigate to the RAWeb app in your web browser. RAWeb will automatically redirect you to the sign in page if you are not already signed in.`,-1),E(n,null,{default:N(()=>[...t[0]||=[b(`p`,null,[w(`By default, RAWeb can be accessed by navigating to `),b(`a`,{href:`https://127.0.0.1/RAWeb`,target:`_blank`,rel:`noopener noreferrer`},`https://127.0.0.1/RAWeb`),w(` in a web browser on the same machine where RAWeb was installed. To access RAWeb from other computers on your local network, replace 127.0.0.1 with your host PC or server’s name.`)],-1),b(`br`,null,null,-1),b(`p`,null,`If you did not install RAWeb, ask your administrator for the URL for your RAWeb instance.`,-1)]]),_:1}),t[3]||=b(`p`,null,[w(`RAWeb will prompt you to enter your username and password. After entering your credentials, click the `),b(`strong`,null,`Continue`),w(` button to sign in to RAWeb.`),b(`br`),w(` If your administrator requires multi-factor authentication, you will be prompted to complete the additional authentication steps after clicking `),b(`strong`,null,`Continue`),w(`.`)],-1),t[4]||=b(`img`,{src:oc,alt:`Screenshot of the RAWeb sign in page`,class:`screenshot`,width:`400`,height:`320`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),E(n,null,{default:N(()=>[...t[1]||=[b(`p`,null,[w(`If your administrator has enabled anonymous access, you may be able to sign in without entering a username or password. In that case, click the `),b(`strong`,null,`Skip`),w(` button to sign in anonymously.`)],-1)]]),_:1})])}}},dc=e({default:()=>mc,title:()=>pc}),fc={class:`markdown-body`},pc=`Sign out of RAWeb`,mc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Sign out of RAWeb`}}),(e,t)=>(z(),v(`div`,fc,[...t[0]||=[b(`p`,null,`To sign out of RAWeb:`,-1),b(`ol`,null,[b(`li`,null,[w(`Click your name in the top-right corner of the RAWeb interface to open the profile menu. `),b(`br`),b(`img`,{width:`260`,src:`data:image/webp;base64,UklGRgwHAABXRUJQVlA4WAoAAAAIAAAAAwEAdwAAVlA4IA4GAACwJgCdASoEAXgAPzGWvFKnJaMhJnXp+OYmCelu3V/svHbf+6ATtU5nQsXk1d3k48Z065wF64/Ze921GlWg1DyhrST6JBkErJ8pvXtBLEgZgpMyd4hCYDS6oBwhP0lwiCiwSu2PzG9v+YR2V4lsjuxg413JwewALYrIz2KmL728B24G8gJ02zVaPlsmrGSJehA3AKESV1Q79PIEwXB+GCNabSAgveqfx+//LCO8oHHChMJuaaCxLPm9dJKgfyny/oBnrbJJ6OvAoQC66u6E2pony+GE/7QLJlUABkKjRVIS8zAEsJbK2yy/USNuD2bz4JF/2rtOVC02ES3SxFbLbKi/W8B5ninpGNC4URpVaupHErSYE+02SUCyz71UOTpf5A0DujeNjBQ1bdGZ7EWM7Mfx/Gm3eZAVYCZaAdkRhwAA/vBDD6uO1nzSe9B2iHDTXGPDFbPr7a6X/3q1g0VouFFXkbF8qYAVe1xrMza22DS93DSjbtWgo85Qa893RZ+zRyMHRhRA/tkEr9K+cZGIoowpGUGdhVbqm4oNdTxKRrgchYlqxReHxwXbQK0R4525NCanN8iJOwQF9KGj8B62M9DoYOFvNO54isSIjNh++UNtk2k66YN8FlYgOyMBlv+i5hh3rkAsFjZCbl/glicIaeuQeGbS1Z21zOjLKlhapS4h2uPrJSe+JTWFi03D0oEUUhYWC4Wokk/fDX7MgGsMgS5JX6QU/U9uUhM3tep/0ND2pW9JvPNHOlf5IB0sndc1Ymf8ENmbp9wcz+9Hl7NWO0cZjPOVjP4OWmtdo1eQB0Lo09FOIHUOZeUl0zfFyddUTJem7vR4RqesXzL/21p8hzJnNz8+4UgVTGKjoF4Q9s15JJUADnKlKJmPBpYm3k72F2sDf3JJJ1sNHkO9LZ6AKmx1duoUUy0tzbf5+jLHa60Pm+pcgrCHZYWAcKjPYPoTJau88uekoDh/CV0IsByzYlwnW4wI1uSUQiv0SkSNzzXkxOrO3h3PqhCvjBY/x3ErAQFp1h90QkUvdhB4tKqlRVf4WI1eq9HI8wFCJtCctiN/dJzuwuS1Ox858q41tGmQPhQVEBrEXtJ/ioZc/W/TLJpSTVMNMxnnpB6ogQ+8ph7yf0RUZ18To4SHEEZvOYp/xPjbeSKt15XErxW0Qm/V2+YOxkwpUou93Hk5CifiVI8dpVGudORh7Bc/DkamyUSCsOZLW7Yk/uuKjnRpEG0fqhkD4PkVbC8nwTuxnJU9hC5LqEpZUIz+RcvnAHVUAjwp7aP1vZrEbQa96eYb2vGHI9gtnqvxHCvDASuQLvPpOSfZWwIAHzIez3DgMAyOu62mPXB9bzlTsrH3cpDf+KNEKk0GHvh/gsySlpeA1r7eN7vRLXfxI2XIqK1ZdzC3sP8xuAx/dWsrSs/6KP9mY8PH0jKLrOFfkiGJu1NfVpsMXV3aQNRDOtPcyN9HkGh2hWEdnGClA9Onlvcsi7jxIrVHmp1swGIolFn1GeGhNYsTt/3meJ2Gqt5++iCA3HVSpc1m0ThSAuWXcHTu9Zmt0Hgy9FRMSdqn6SC7iE8j4tPAxH4YHIwoSoR/GVd7BsWEwHD+W7qpyxq5GhFztH7q9sIrUOLq7YweLG0W3zr2FKj7Anr7bafviQV1cwgO2V8uaG81PV8LdFIHsBdXwCxKtp+q+GqKiQ1s4JN5HkFqywwBXHJaG66iyEP3bTDe8Mc0ffu7bP4P0/DtCcd9ExDHs1hs+1marD1195vBfyGt0dTlnlCSSMNRKtLOQR3vo10cSqqZ6jPuYeLy91Dd5390KJnBSayredFWfr0aNuAGKMAeqUTGbJ46lvPyoLg5/ZCebnn5gV/Cpvqe3gvoqJv+/Y6zKnjmwwhHjaxbNGgFENpn88lCV6vRUGqnoRMesxpzX0l9c9r8r3qUSyKyVNHXvqpssLQOeGrBs+wuajDVLPWEBD1smrkmEHM1nPRAtEGL0N6Mlb88aFDb/2cKShoRunSEKr4iHQXmceUn/nIB0vbkm1WIix7rl9vF1OHqdorAzLFaVK0AAABEtKGA0GPu8AAAAEVYSUbYAAAASUkqAAgAAAAGABIBAwABAAAAAQAAABoBBQABAAAAVgAAABsBBQABAAAAXgAAACgBAwABAAAAAgAAADEBAgARAAAAZgAAAGmHBAABAAAAeAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMQAABQAAkAcABAAAADAyMzABoAMAAQAAAAEAAAACoAQAAQAAAAQBAAADoAQAAQAAAHgAAAAFoAQAAQAAALoAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAA`,class:`screenshot`,height:`120`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click the `),b(`strong`,null,`Sign out`),w(` option in the profile menu. `),b(`em`,null,[w(`Alternatively, you may press `),b(`strong`,null,`Alt + L`),w(` on your keyboard to sign out using the keyboard shortcut.`)])]),b(`li`,null,`RAWeb will sign you out and redirect you to the sign in page.`)],-1),b(`p`,null,`When you sign out of RAWeb, RAWeb will clear your authentication session and cached data related to your account’s resources. RAWeb will preserve your non-sensitive user preferences in the browser.`,-1)]]))}},hc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/select-method-50a8vvKF.webp`,gc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/no-methods-ChDhbk-3.webp`,_c=e({default:()=>xc,nav_title:()=>bc,title:()=>yc}),vc={class:`markdown-body`},yc=`Connection methods for accessing remote resources`,bc=`Connection methods`,xc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Connection methods for accessing remote resources`,nav_title:`Connection methods`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`RouterLink`);return z(),v(`div`,vc,[t[7]||=f(`<p>RAWeb supports multiple different connection methods for accessing remote resources. When you first connect to a resource, RAWeb will prompt you to choose a connection method. The available connection methods may vary based on the type of resource you are connecting to and how your administrator has configured RAWeb.</p><p>Available connection methods may include:</p><ul><li><a href="docs/connection-methods/#download-an-rdp-file">Download an RDP file</a></li><li><a href="docs/connection-methods/#launch-via-rdp-protocol">Launch via rdp://</a></li><li><a href="docs/connection-methods/#connect-in-browser">Connect in browser</a></li></ul><p>The connection method dialog will show an option for each available method for the resource. To use a connection method, you may either:</p><p>(a) select the method and click the <strong>Just once</strong> button to connect using that method this time, <br> (b) double click the method to connect using that method this time, or <br> (c) select the method and click the <strong>Always use this method</strong> button to set that method as your preferred connection method for that resource.</p>`,5),E(n,null,{default:N(()=>[...t[0]||=[w(` If you choose to always use a connection method, RAWeb will remember your choice and automatically use that method for future connections to the same resource without showing the connection method dialog again. `,-1)]]),_:1}),t[8]||=b(`img`,{width:`400`,src:hc,class:`screenshot`,alt:`A dialog with a list of connection methods from which the user must choose.`,height:`256`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[9]||=b(`p`,null,[w(`If no connection methods are enabled, you will see the following dialog: `),b(`br`),b(`img`,{width:`400`,src:gc,class:`screenshot`,alt:`A dialog explaining that there are no connection methods available.`,height:`185`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[10]||=f(`<h2>Reset the preferred connection method</h2><ol><li>Click the <strong>more options</strong> button (•••) on the resource card to open the context menu.</li><li>Choose <strong>Connect with…</strong> from the menu.</li><li>Select a different method and choose <strong>Just once</strong> to clear your preferred connection method.</li></ol><h2>Methods</h2><h3 id="download-an-rdp-file">Download an RDP file</h3><p>When you choose the <strong>Download an RDP file</strong> connection method, RAWeb will generate an RDP file for the selected resource and download it to your computer. You can then open this RDP file with a compatible RDP client application to connect to the resource.</p><h3 id="launch-via-rdp-protocol">Launch via rdp://</h3><p>When you choose the <strong>Launch via rdp://</strong> connection method, RAWeb will attempt to directly launch the resource without needing to download an RDP file first. This connection method may require additional software to be installed on your computer to handle rdp:// URIs.</p>`,7),E(n,{severity:`attention`},{default:N(()=>[...t[1]||=[b(`p`,null,[w(`This connection method will not appear when the RDP file has been signed.`),b(`br`),w(` Signed RDP files are too long to be launched via rdp:// URIs.`)],-1)]]),_:1}),t[11]||=f(`<p id="additional-software-for-rdp-protocol-uris">See the table below for enabling support for rdp:// URIs on different platforms:</p><table><thead><tr><th>Platform</th><th>Required application</th></tr></thead><tbody><tr><td>Windows</td><td><a href="https://apps.microsoft.com/detail/9N1192WSCHV9?hl=en-us&amp;gl=US&amp;ocid=pdpshare" target="_blank" rel="noopener noreferrer">Remote Desktop Protocol Handler</a> from the Microsoft Store or from <a href="https://github.com/jackbuehner/rdp-protocol-handler/releases" target="_blank" rel="noopener noreferrer">jackbuehner/rdp-protocol-handler</a></td></tr><tr><td>macOS</td><td><a href="https://apps.apple.com/us/app/windows-app/id1295203466" target="_blank" rel="noopener noreferrer">Windows App</a> from the Mac App Store</td></tr><tr><td>iOS or iPadOS</td><td><a href="https://apps.apple.com/us/app/windows-app-mobile/id714464092" target="_blank" rel="noopener noreferrer">Windows App Mobile</a> from the App Store</td></tr><tr><td>Android</td><td>Not supported</td></tr></tbody></table><h3 id="connect-in-browser">Connect in browser</h3><p>When you choose the <strong>Connect in browser</strong> connection method, RAWeb will attempt to launch the resource directly within your web browser. This connection method has some limitations compared to using dedicated, local RDP clients, but it can be convenient if your device does not have a compatible RDP client application available or if you prefer to connect without leaving your browser.</p>`,4),b(`p`,null,[t[3]||=w(`For more information about the `,-1),t[4]||=b(`strong`,null,`Connect in browser`,-1),t[5]||=w(` connection method, see `,-1),E(r,{to:`/docs/web-client/`},{default:N(()=>[...t[2]||=[w(`Access resources via the web client`,-1)]]),_:1}),t[6]||=w(`.`,-1)])])}}},Sc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/favorites-CA-VQsmo.webp`,Cc=e({default:()=>Ec,title:()=>Tc}),wc={class:`markdown-body`},Tc=`Favorites`,Ec={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Favorites`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,wc,[t[4]||=b(`p`,null,[w(`Favorites let you quickly access your most-used apps and desktops. Favorited resources appear on the `),b(`strong`,null,`Favorites`),w(` page, which you can reach from the left navigation rail. The `),b(`strong`,null,`Favorites`),w(` page groups your favorited resources into separate sections for devices and apps.`)],-1),t[5]||=b(`img`,{width:`640`,src:Sc,class:`screenshot`,alt:`A screenshot of the Favorites page showing favorited apps and desktops grouped into separate sections.`,height:`482`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[6]||=f(`<p>Favorites are enabled by default. If favorites are disabled by your administrator, the Favorites page and the add/remove options will not be available.</p><h2>Adding a resource to favorites</h2><p>You can favorite an app or desktop from the <strong>Apps</strong> or <strong>Devices</strong> page:</p><ol><li>Locate the resource you want to favorite.</li><li>Click the <strong>more options</strong> button (•••) on the resource card to open the context menu.</li><li>Click <strong>Add to favorites</strong>.</li></ol><p>If the resource is published by multiple terminal servers, there will be a separate <strong>Add to favorites</strong> entry for each terminal server. For clarity, the terminal server name will appear below the menu item label. Favorites are tracked per terminal server, so you can favorite the same app on one server without favoriting it on another.</p><h2>Removing a resource from favorites</h2><ol><li>Locate the favorited resource on the <strong>Apps</strong>, <strong>Devices</strong>, or <strong>Favorites</strong> page.</li><li>Click the <strong>more options</strong> button (•••) on the resource card to open the context menu.</li><li>Click <strong>Remove from favorites</strong>.</li></ol><h2>Disabling favorites</h2><p>You can completely disable the favorites feature if you don’t want to use it. This hides the Favorites page from the navigation rail and removes all add/remove options from each resource’s context menu.</p><p>Favorites may be disabled via either of the following methods:</p><ul><li><a href="docs/favorites/#disable-favorites-from-favorites-page">From the Favorites page</a></li><li><a href="docs/favorites/#disable-favorites-from-settings">From Settings</a></li></ul><h3 id="disable-favorites-from-favorites-page">From the Favorites page</h3><p>Click the <strong>Disable favorites</strong> link at the bottom of the Favorites page. This disables the favorites feature and hides the Favorites page from the navigation rail. This link only appears if you have no favorites.</p><h3 id="disable-favorites-from-settings">From Settings</h3><ol><li>Open the <strong>Settings</strong> page.</li><li>Find the <strong>Favorites</strong> section.</li><li>Toggle <strong>Enable favorites</strong> off.</li></ol>`,15),E(r,null,{default:N(()=>[b(`p`,null,[t[1]||=w(`Enabling `,-1),E(n,{to:`/docs/simple-mode/`},{default:N(()=>[...t[0]||=[w(`simple mode`,-1)]]),_:1}),t[2]||=w(` automatically disables the favorites feature. To use favorites, disable simple mode first.`,-1)])]),_:1}),t[7]||=f(`<h2>Exporting and importing favorites</h2><p>RAWeb stores your favorites locally in your browser. You can export them to a JSON file and import them on another device or browser to restore your favorites.</p><h3>Exporting favorites</h3><ol><li>Open the <strong>Settings</strong> page.</li><li>Find the <strong>Favorites</strong> section.</li><li>Click <strong>Export</strong>. RAWeb will download a <code>favorites.json</code> file to your device.</li></ol><h3>Importing favorites</h3><ol><li>Open the <strong>Settings</strong> page.</li><li>Find the <strong>Favorites</strong> section.</li><li>Click <strong>Import</strong> and select a previously exported <code>favorites.json</code> file.</li></ol>`,6),E(r,null,{default:N(()=>[...t[3]||=[b(`p`,null,`Importing favorites replaces your current favorites with the ones in the file. The import file must be a JSON array of favorites in the format exported by RAWeb.`,-1)]]),_:1})])}}},Dc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/properties-dialog-remoteapp-D1w8CG-1.webp`,Oc=e({default:()=>Mc,nav_title:()=>jc,title:()=>Ac}),kc={class:`markdown-body`},Ac=`View connection properties for a RemoteApp or desktop`,jc=`View resource properties`,Mc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`View connection properties for a RemoteApp or desktop`,nav_title:`View resource properties`}}),(e,t)=>{let n=Q(`InfoBar`);return z(),v(`div`,kc,[t[1]||=b(`p`,null,`Every RemoteApp and desktop in RAWeb has a set of connection properties that describe how the resource connects to its terminal server. These properties come from the RDP file that RAWeb generates for the resource and include settings like the terminal server address, display configuration, audio behavior, and more.`,-1),t[2]||=b(`img`,{width:`600`,src:Dc,class:`screenshot`,alt:`A screenshot of the properties dialog's RemoteApp tab.`,height:`549`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[3]||=f(`<h2>Opening the properties dialog</h2><p>To open the properties dialog for a resource:</p><ol><li>Locate the app or desktop on the <strong>Apps</strong> or <strong>Devices</strong> page.</li><li>Click the <strong>more options</strong> button (•••) on the resource card to open the context menu.</li><li>Click <strong>Properties</strong>.</li></ol><h3>Selecting a terminal server</h3><p>If the resource is hosted on more than one terminal server, RAWeb will ask you to select which terminal server’s properties you want to view before opening the properties dialog. Select the terminal server from the list and the properties dialog will open.</p><h2>Reading the properties dialog</h2><p>The properties dialog shows the RDP file properties for the selected resource, organized into sections based on the type of setting. The sections that can appear in the properties dialog include:</p><table><thead><tr><th>Section</th><th>Description</th></tr></thead><tbody><tr><td><strong>RAWeb</strong></td><td>Metadata about the resource, used by RAWeb</td></tr><tr><td><strong>Connection</strong></td><td>The terminal server address, port, and other network-level settings</td></tr><tr><td><strong>Display</strong></td><td>Screen resolution, color depth, and display behavior</td></tr><tr><td><strong>Gateway</strong></td><td>RD Gateway hostname and authentication settings, if configured</td></tr><tr><td><strong>Hardware</strong></td><td>Device redirection settings for printers, drives, USB devices, and more</td></tr><tr><td><strong>RemoteApp</strong></td><td>The application path, display name, and launch parameters (RemoteApps only)</td></tr><tr><td><strong>Session</strong></td><td>Audio playback, keyboard behavior, and session-level settings</td></tr><tr><td><strong>Signature</strong></td><td>The digital signature of the RDP file, if the file was signed before it was provided to RAWeb</td></tr></tbody></table>`,8),E(n,{severity:`attention`},{default:N(()=>[...t[0]||=[b(`p`,null,[w(`Sections that have no properties set for the resource will not appear in the dialog. For example, the `),b(`strong`,null,`Gateway`),w(` section only appears if gateway properties are configured for the resource.`)],-1)]]),_:1}),t[4]||=b(`p`,null,[w(`Each property shows its current value. Properties that have not been set are shown as `),b(`strong`,null,`Not set`),w(`.`)],-1),t[5]||=b(`p`,null,`To see a description for a property, hover your mouse over the property name to see a tooltip with more information about what the property does and how it affects your connection.`,-1)])}}},Nc=e({default:()=>Lc,nav_title:()=>Ic,title:()=>Fc}),Pc={class:`markdown-body`},Fc=`Combine apps across servers: Show one icon per app`,Ic=`Combine apps across servers`,Lc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Combine apps across servers: Show one icon per app`,nav_title:`Combine apps across servers`}}),(e,t)=>{let n=Q(`InfoBar`);return z(),v(`div`,Pc,[t[2]||=f(`<p>When the same RemoteApp or desktop is published by more than one terminal server, RAWeb can either show a separate icon for each server or combine them into a single icon. The <strong>Combine apps across servers</strong> setting controls this behavior.</p><p>When combining is enabled, RAWeb shows only one icon for each app regardless of how many terminal servers it is published on. If multiple terminal servers are available when you launch the app, RAWeb will ask you to pick a terminal server. When only one terminal server is available for the app, it connects immediately without a prompt.</p><p>When combining is disabled, each terminal server shows its own icon for each app. This can result in duplicate icons when the same app is available on multiple servers.</p><p>Combining is enabled by default.</p><h2>Enabling or disabling combine mode</h2><ol><li>Open the RAWeb app and go to the <strong>Settings</strong> page.</li><li>Find the <strong>Combine apps across servers</strong> section.</li><li>Toggle <strong>Enable combined apps</strong> on or off.</li></ol>`,6),E(n,null,{default:N(()=>[...t[0]||=[b(`p`,null,[w(`This setting requires your browser to support the `),b(`code`,null,`requestClose()`),w(` method on `),b(`code`,null,`<dialog>`),w(` elements. If your browser does not support it, the toggle will be disabled. All modern browsers support this feature.`)],-1)]]),_:1}),E(n,null,{default:N(()=>[...t[1]||=[b(`p`,null,`If your administrator has configured this setting as a policy, the toggle will be disabled and you will not be able to change it. Contact your administrator if you need to change this behavior.`,-1)]]),_:1})])}}},Rc=e({default:()=>Vc,title:()=>Bc}),zc={class:`markdown-body`},Bc=`Flatten folders`,Vc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Flatten folders`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,zc,[t[4]||=f(`<p>Apps and desktops in RAWeb can be organized into virtual folders. When flatten folders is enabled, RAWeb ignores the folder hierarchy and displays all resources together in a single flat list instead. This is useful if you prefer not to navigate through folders to find a resource.</p><p>Flatten folders is disabled by default.</p><h2>Enabling or disabling flatten folders</h2><ol><li>Open the <strong>Settings</strong> page.</li><li>Find the <strong>Flatten folders</strong> section.</li><li>Toggle <strong>Enable flat mode</strong> on or off.</li></ol>`,4),E(r,null,{default:N(()=>[b(`p`,null,[t[1]||=w(`Flatten folders is also supported in `,-1),E(n,{to:`/docs/simple-mode/`},{default:N(()=>[...t[0]||=[w(`simple mode`,-1)]]),_:1}),t[2]||=w(`.`,-1)])]),_:1}),E(r,null,{default:N(()=>[...t[3]||=[b(`p`,null,`If your administrator has configured this setting as a policy, the toggle will be disabled and you will not be able to change it.`,-1)]]),_:1})])}}},Hc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/desktop-card-port-visible-DZxUaDfW.webp`,Uc=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/desktop-card-port-hidden-D2FPMRkp.webp`,Wc=e({default:()=>Jc,nav_title:()=>qc,title:()=>Kc}),Gc={class:`markdown-body`},Kc=`Hide ports from terminal server names`,qc=`Hide ports`,Jc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Hide ports from terminal server names`,nav_title:`Hide ports`}}),(e,t)=>{let n=Q(`InfoBar`);return z(),v(`div`,Gc,[t[1]||=b(`p`,null,[w(`Terminal server names in RAWeb sometimes include a port number (for example, `),b(`code`,null,`myserver:3389`),w(`). When the same hostname only uses a single port, the port number is redundant. The `),b(`strong`,null,`Hide ports`),w(` setting removes the port from the terminal server name in those cases, leaving just the hostname.`)],-1),t[2]||=b(`p`,null,`This setting only hides the port when a given hostname is used on exactly one port. If the same hostname appears on multiple ports, the ports remain visible so you can distinguish between them.`,-1),t[3]||=b(`p`,null,`Hide ports is disabled by default.`,-1),t[4]||=b(`table`,null,[b(`thead`,null,[b(`tr`,null,[b(`th`,null,`Ports visible`),b(`th`,null,`Ports hidden`)])]),b(`tbody`,null,[b(`tr`,null,[b(`td`,null,[b(`img`,{width:`320`,src:Hc,class:`screenshot`,alt:`Screenshot of RAWeb showing terminal server names with ports visible.`,height:`373`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`td`,null,[b(`img`,{width:`320`,src:Uc,class:`screenshot`,alt:`Screenshot of RAWeb showing terminal server names with ports hidden.`,height:`373`,xmlns:`http://www.w3.org/1999/xhtml`})])])])],-1),t[5]||=b(`h2`,null,`Enabling or disabling hide ports`,-1),t[6]||=b(`ol`,null,[b(`li`,null,[w(`Open the `),b(`strong`,null,`Settings`),w(` page.`)]),b(`li`,null,[w(`Find the `),b(`strong`,null,`Hide ports from terminal server names`),w(` section.`)]),b(`li`,null,[w(`Toggle `),b(`strong`,null,`Hide ports when possible`),w(` on or off.`)])],-1),E(n,null,{default:N(()=>[...t[0]||=[b(`p`,null,`If your administrator has configured this setting as a policy, the toggle will be disabled and you will not be able to change it.`,-1)]]),_:1})])}}},Yc=e({default:()=>Qc,title:()=>Zc}),Xc={class:`markdown-body`},Zc=`Icon backgrounds`,Qc={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Icon backgrounds`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,Xc,[t[4]||=b(`p`,null,`When icon backgrounds are enabled, RAWeb adds a square background with padding behind each app and desktop icon. This can make icons easier to distinguish when the icon itself has a transparent background or blends into the card color.`,-1),b(`p`,null,[t[1]||=w(`Icon backgrounds are enabled by default and only affect the `,-1),E(n,{to:`/docs/view-modes/`},{default:N(()=>[...t[0]||=[w(`card view`,-1)]]),_:1}),t[2]||=w(`. Icons in grid, tile, and list views are not affected and never show icon backgrounds.`,-1)]),t[5]||=b(`table`,null,[b(`thead`,null,[b(`tr`,null,[b(`th`,null,`With background`),b(`th`,null,`Without background`)])]),b(`tbody`,null,[b(`tr`,null,[b(`td`,null,[b(`img`,{width:`240`,src:`data:image/webp;base64,UklGRv4HAABXRUJQVlA4WAoAAAAIAAAAcQEA+QAAVlA4IAAHAADwOQCdASpyAfoAPzGSv1YnJL+/onbaA/YmCelu3V8KSWC2ecX0i5r8T+9lgA3btI7NP8ph9EyHsQP96n+xWLED/eLR1aCf5isWDBlTc1dy0t7xY4/826nMptKQVuNndnLFYTNlyZD2LXcrbKpgg/3HIp77jMmzr8Mw1423xaT1oPUWlPoXYX6b1+BQkw3au9SV2vtf5i0oyHrtuY3q3tIc0yX9kCPI+PSVtAvOZJVhToiHV3y/93eqAXY7P4E04ER4EbkULz2s56N62ypud3qEh5D/d/QSmlEWo8dpfty5fNEWL5MVTSXWG3nXsN5kNUtA1WyVG/LJ6dP7xFTqNHmWSpZCxdHi+SWpv2d0BOOW476jp2nrcjBSE7TB7ayKbWnS6eNdktKSwY6w03g8rt6jBikJOTMHiJp6HqMd6aO6UJMWMO0oYmUPUQyQAMQ/W8IIyWX9MD063eV8IsHPvDubg49Tv7ionANcuQiPJAVlJakuWJ1Az/qDzj4eDxb5YpkAAcxL9sG/bCShORmIhEOtEf3QOeX2qZ8wSbFN0zgquyejRaQSzDdlxecIW0DoOb+r5vPQcEfrix8c4TijSarmJlD25Z0oSR9KFWirZQVaKtFWiolevpgAAP7vFaxzIVr0XUyzmXvrSr3e39VacLyxnYnIgiw6nubEvrZOsrbjJuPyvpofuHeGHtV+EUITLMWhMFLOhIX4L51BzzI8bvIKUVigeXT1AZnjQlZk72q2S2n3G1jTGBC/XHQTP1Od6VLtgJIU8OV2zBk2JT9y6uAB3GVTO0fIz7s3g+WSqgh9rdWovmHNBVgpCHZZHLLi/F+4ppkfay04Szrn+KQ6B2nSH+mE3mCet1R3qWiPwkhawxH40WaG30SKJs79vtKrCbzBOJUvwh9xXhRQ+KTn/XisS33eNUPdgMcPbNNH3wpCY+8sdBkfXTh4vykoEouI0TVV1ToXbZcg+y1p5XZ1vNxSe1ChcQlDgRYs0dt95DvyLEfYSpSwnDld197FfU/bgVlBw/4q1X6msE5mRt8BYTVCj1TaF4uoA8meN/DvND4tQ3bGRxF8IomVy8LiT60kyzC3rH4o7ipxwOMofYHhXQ/wuVCeTxb5RkgnoIqRU+MggjlIYcyMXRKs1lz4sQ3cXgq1ch7pUymKSAFaP+wEjs4NPdurDp5AxR1OcTBn5EEQO/f0HglRPaQxsn3stCDTcqeE5v7gMroXNyvG7Si+PMpsYbm7qlbhJYqOXsUYveuLToyGQZpxtzYfIOo1+AD1FqluJ900+UdlX/318kouQJVKR/JLKEEip2NOJ3wtiMh29sn6X/MKzYQuhPeuXwiDpxWRQXTlMrZw0aTcATReW358BR17geIM6FKUT9lVx+aczBzmZVmqz6SVV61+ijbg0VYWXGKCi1lolvOOxcHMib7PgGSm9wDCO42++s3ooRyxtMPS6z57/ZKFfIkppiArRk95/wNQG2/C85nH77+GoRVhIiPNwwtWsm5krVuH4Dfu23U+VBvjKaoKKBFejPUxzx4+W3w4DMx7ihggIIyu8FX1oRDMf7HY/IKb3stwNxDEoFs7qxj+c7e0T4dLnjwzZOnPnsc3PTsx29mNmtTf76kAb3Z7ePz4NrGX+2819LSg0ms6bd0Umlreusxq5noxxZtZ+xPHjw+2Qj7UAkOw5eVrbvgh3WSSieIQW0LqRarR3XKUux0tBNvo6elXK8LeGqBxQYtxy0AMxWaNqXOC02+ABhyRG0vmdCtohW1uS92qe3XQIivIUffKjkqjobqACEGi+r7BXUTO95YD79/numoqc3cFk8lEcO+PEYnTCBUewlaHal8XtC6sFYq/6XElikM3rskZ8MHMLDEFKNpMrwaBytmK8UKrOOA31QBFHD8afgFlE8ZWSYLJL27zOu2n9J1OAHq4D6xwj/QmZO4i7pi8wqxYVt+XfYcRM+wbrmjvLK8LMqjMWngEEFTGKTB5ByFINlZKrT25i8JYY+ezwoWTuanDGGFXiaEywMhJamTFKTMQlNC+Sn0CS1f/w8vb0BO08CEGkXL86rJ3Ml0EIff1H0RZvo2psParaAqGQZjiQE9KIz3hU7q3pZqHdjJB1NDEEpVr15YuWXd7jlkgAWp01uWurM+EgBJPhTCt2VjhbM5q918LtjrX3KcltIHUP4k4oWpDwA/PV8ksspdxSR4kn4C5a3u9WjTNEB4+sb0yDmrsyCwOfREf1nGfylnlTYhvA9FARF16ztmNpr9BIQnDW736wz0lwGwAAMNuhQ4T89OF1n4sRYFLp25r47iFFpyxiEW6jmHI1CzXHZWmGTAzj4Wi6Iu332BI3DjdgPtBaa7CprHfVRM+viOJUTgAAA1+Oq8MLSQAANAtn3qTAAAARVhJRtgAAABJSSoACAAAAAYAEgEDAAEAAAABAAAAGgEFAAEAAABWAAAAGwEFAAEAAABeAAAAKAEDAAEAAAACAAAAMQECABEAAABmAAAAaYcEAAEAAAB4AAAAAAAAAGAAAAABAAAAYAAAAAEAAABQYWludC5ORVQgNS4xLjEyAAAFAACQBwAEAAAAMDIzMAGgAwABAAAAAQAAAAKgBAABAAAAcgEAAAOgBAABAAAA+gAAAAWgBAABAAAAugAAAAAAAAACAAEAAgAEAAAAUjk4AAIABwAEAAAAMDEwMAAAAAA=`,class:`screenshot`,alt:`Screenshot of an app card in RAWeb with the icon background enabled.`,height:`162`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`td`,null,[b(`img`,{width:`240`,src:`data:image/webp;base64,UklGRq4HAABXRUJQVlA4WAoAAAAIAAAAcQEA+QAAVlA4ILAGAACwNwCdASpyAfoAPzGWwFcnJT+/ohQJy/YmCelu3V8KUGqheyHphxtUvSAcrxolLi/Elj1EwT9RL15LHqJeJSzPYksekfzdvJY9S5/h0SlODdXm9NP6nuVjGH368z29n9Oa2vVr1QwRf9D+8oNLemGoR3P6gSdiYEq82sQc/Ue9e/03VQlEYok/SfqkrOaz3BCVmexSQoYaUqk3aNgXJSok386uPcek5+JvJnDcZfE89iTYY0Ht68aOeQUBGtqChBeGp+Dh6YnWW/h48riI2lP87G+3EWyJ4TBO7y6QwV2FoEOGOq1BayGOggvpl+5EoyucSrTSUExbJJOEOPGGAGQ088i6sW2xTO3RFZiccpN7kVz2ETge/RSs2nPe2+NLnwjHfHxHYCF9F3LUoXI70rLnphpt/0fg9aAaR1AwNI25AyjZjIiAnXrwoV8rfAk/4Q4gEpiiqcVE4BHBD/4+VborA79h2XYMpXjeAxZ/dcgMMdJtUfr7JNBZ41TEHgJ81AUKJ0ZeZATCJ3UvyxUjpPwboCLcxvykyU9wAgt2RsRQlZe5jNoz6GHt0BFuYqHM73kAZoMGaiPiW62hRNoUTaFE2hIK0qgAAP7vFazKkx9MzqXSHaaBrFoDTfvYr7UfW2B6n4QhXrABDGFVABEVtwvT2r00P3DuA64V4Q28pXd6YXr0WO5hb5H52N/o1lMALaiuVypCtvIcSCuzdNn/kiSf+8nUsW7cGvdpISnFRr70p9dcIs6E0uQ5KiAl1BtE5QsSuiQbJNK8+hlOVQ0TTyGIalqQmkmAJVNTxWpA/k5T6/RGPl0ntvESiiTEcTDVip2WhJIa+aUcOlxluJVxUpSQ7sxodI2NhYpNcCrK9/QGU/uzDYFy/sx5nuNlWtyB/+lA5rAcfbjKLQ1eUGNjBwIGux6CY4yd6+IbZJzpyKtDQGpZtiLoLB5tJS3PRhiliZPrXUGIteADgvIlVg0moFwxVy1GXtnAptuX1ohX9A+tRWwxJCcCL0DdTCzKR32mI2LKg5zqQ5vr3gOsBEQQ5BneNzvEtcGy8nysHzUWeFrQAWzuGs9paIq5l9ScuKxf6e5WiugwaM5JOzoxaEQmJNXLrjAMtEsAK0q0sNDRzAFQG9zkKHpfLQzGXaCen+8ukdBF70QWDt5mGCzmoyI8iSqMH/IZheHLOk7un4uavZR7RPDPmb6s1e5294+bw0kcRPxl3rrAoSax94dUvhy6FM60eZVi9YDLtQumr2+hAU8Y64lQC9YDQZ7ZLrsyQ9vWKhP/PdfDXbSStjnw4Qma2OFZRCzLJvmrKho/Lu6PcCnEu2GbW1A+C3MGoL/cYXcS7BoBSuU0PsenG0rLshiVR4tN28A+kakqIbqteWFi2Jtc+/iDraTqCmzzQhNK9u4VX4h5JgNsGGM31E+vTvoxem9H603uj5jjrT6o7t8Op+c3YkAXqdOyF+exvMFRYGyXxqNsxizJz73zus4rb05O2nK6qMl+VFymd9+IaztJ+l55ozSq8yEcQ6iSjCvj4HvUr19w0emZf0w0r/qZ9aV10qEmzNg2HMOX3/OuGl64re/GunPRSw6nFhDJ96PiHzheANXTkPGNMfdGAtD125cTm5GrujCtm3einzoiNjNPn5abcFZ/g6P0D+gSOF9IyXigz0qysqUUv1cof3kSwq6x5ScPFjdLV5EoDMap3BfIeXOIX6yX/Chc2TN4692IuteW0ujavxHOZ9kdXaTowW7L5iZFr2NnC4vck0MVWVrgJ1uu4cOl/OkYam3NtseSj2FJZQbGIevff5rtQ1racH9v+lNube6LfZ365flp1qFqRoHbNgmiPHXWUW8hcds13/M6xPdBHZ/e65a+Xbto/ho6ScGMT75vftoa4GA/5GQsSyyhYviW3H3nVr++hv8dCH87guQ5x17cWcbtsdzEjE2GHo9FcqjK7Bmv+ZneO17bXn2a0QGcWNoAzjpIJZn1HGeXQ0SIPC7H65CDhaah+SsDDIfjSvNveP/41VzAze0H4TSYv/gTQAfHz8HW2Sme/1p92VeepMZIFYeJ06GxW/eS48Ap77dTzoAUYdV4rnYX9vdALPmu1NQpOzTQuc7h1ztkOH8GkF9Sx4LuUAlE3mwC203OVTp05zZaOl/yDbWsQyMnh4vyXVBzYzvHmjvsY4gAAAWFuf6LN+jmG1SsbxzpWqt1t00uJhW1GvmS70YddZN7m0B0QuDJ4MsC1p9xQWpQno7R5LFdOPhRCW8JuJJEbkAAymo6sE0AAAAJzIDaD8AAAEVYSUbYAAAASUkqAAgAAAAGABIBAwABAAAAAQAAABoBBQABAAAAVgAAABsBBQABAAAAXgAAACgBAwABAAAAAgAAADEBAgARAAAAZgAAAGmHBAABAAAAeAAAAAAAAABgAAAAAQAAAGAAAAABAAAAUGFpbnQuTkVUIDUuMS4xMgAABQAAkAcABAAAADAyMzABoAMAAQAAAAEAAAACoAQAAQAAAHIBAAADoAQAAQAAAPoAAAAFoAQAAQAAALoAAAAAAAAAAgABAAIABAAAAFI5OAACAAcABAAAADAxMDAAAAAA`,class:`screenshot`,alt:`Screenshot of an app card in RAWeb with the icon background disabled.`,height:`162`,xmlns:`http://www.w3.org/1999/xhtml`})])])])],-1),t[6]||=b(`h2`,null,`Enabling or disabling icon backgrounds`,-1),t[7]||=b(`ol`,null,[b(`li`,null,[w(`Open the `),b(`strong`,null,`Settings`),w(` page.`)]),b(`li`,null,[w(`Find the `),b(`strong`,null,`Icon backgrounds`),w(` section.`)]),b(`li`,null,[w(`Toggle `),b(`strong`,null,`Enable icon backgrounds`),w(` on or off.`)])],-1),E(r,null,{default:N(()=>[...t[3]||=[b(`p`,null,`If your administrator has configured this setting as a policy, the toggle will be disabled and you will not be able to change it.`,-1)]]),_:1})])}}},$c=e({default:()=>rl,nav_title:()=>nl,title:()=>tl}),el={class:`markdown-body`},tl=`Customize the language of the RAWeb interface`,nl=`Language`,rl={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Customize the language of the RAWeb interface`,nav_title:`Language`}}),(e,t)=>{let n=Q(`InfoBar`);return z(),v(`div`,el,[t[2]||=b(`p`,null,`By default, the RAWeb web client uses each user’s browser language preference to determine which language to display the interface in. This policy overrides that preference and forces all users to see the interface in a specific language.`,-1),t[3]||=b(`h2`,null,`Changing the interface language`,-1),t[4]||=b(`ol`,null,[b(`li`,null,[w(`Open the RAWeb app and go to the `),b(`strong`,null,`Settings`),w(` page.`)]),b(`li`,null,[w(`Find the `),b(`strong`,null,`Language`),w(` section.`)]),b(`li`,null,`Choose a different language from the dropdown menu.`)],-1),E(n,null,{default:N(()=>[...t[0]||=[b(`p`,null,`This setting will be saved in your browser’s local storage and will persist across sessions. If you clear your browser’s local storage or use a different browser, you will need to set the language again.`,-1)]]),_:1}),E(n,{severity:`caution`},{default:N(()=>[...t[1]||=[b(`p`,null,`Your administrator may have configured a forced language policy that overrides this setting. If the language dropdown is disabled or missing, contact your administrator for assistance.`,-1)]]),_:1}),t[5]||=b(`p`,null,[w(`If you are interested in contributing translations for additional languages, please review `),b(`a`,{href:`https://github.com/kimmknight/raweb/blob/master/TRANSLATING.md`,target:`_blank`,rel:`noopener noreferrer`},`Translating RAWeb`),w(`.`)],-1)])}}},il=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/simple-mode-Dzxa0Q8A.webp`,al=e({default:()=>ll,nav_title:()=>cl,title:()=>sl}),ol={class:`markdown-body`},sl=`Simple mode: Use a single unified view for all devices and apps`,cl=`Simple mode (unified view)`,ll={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Simple mode: Use a single unified view for all devices and apps`,nav_title:`Simple mode (unified view)`}}),(e,t)=>(z(),v(`div`,ol,[...t[0]||=[b(`p`,null,`By default, RAWeb provides separate tabs for device resources and RemoteApp resources. If you want a single unified view for all your resources, you can enable simple mode in RAWeb’s settings. When simple mode is enabled, RAWeb will display all devices and apps together in a single list on the home page, instead of separating them into different tabs. RAWeb will also hide the left navigation rail.`,-1),b(`p`,null,`Simple mode is most similar to the RAWeb interface in versions before the Spring 2025 redesign and is ideal for users who prefer the old interface.`,-1),b(`img`,{width:`680`,src:il,class:`screenshot`,height:`461`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),f(`<h2>Enabling simple mode</h2><ol><li>Open the RAWeb app and go to the <strong>Settings</strong> page.</li><li>Find the <strong>Simple mode</strong> option and toggle it on.</li><li>Exit the settings page by clicking or tapping the back button in the top-left corner of the page.</li></ol><h2>Disabling simple mode</h2><ol><li>Open the RAWeb app.</li><li>In the top-right corner of the titlebar, click or tap the settings icon (gear) to open the settings menu.</li><li>Find the <strong>Simple mode</strong> option and toggle it off.</li><li>Exit the settings page by clicking or tapping any of the navigation rail buttons in the left sidebar.</li></ol>`,4)]]))}},ul=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/toolbar-BT12fHm2.webp`,dl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/view-card-device-cI9Cmkd5.webp`,fl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/view-card-app-Dxo6DJsK.webp`,pl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/view-grid-t33q_VJy.webp`,ml=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/view-tile-BokWlaUH.webp`,hl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/view-list-BRO95iwH.webp`,gl=e({default:()=>bl,nav_title:()=>yl,title:()=>vl}),_l={class:`markdown-body`},vl=`View modes, sorting, and filtering`,yl=`View modes and filters`,bl={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`View modes, sorting, and filtering`,nav_title:`View modes and filters`}}),(e,t)=>{let n=Q(`RouterLink`);return z(),v(`div`,_l,[t[5]||=b(`p`,null,[w(`The `),b(`strong`,null,`Apps`),w(`, `),b(`strong`,null,`Devices`),w(`, and `),b(`strong`,null,`Apps and desktops`),w(` (simple mode) pages each have a toolbar for controlling how resources are displayed. The toolbar includes controls for sorting, changing the view mode, filtering by terminal server, and searching.`)],-1),t[6]||=b(`p`,null,`RAWeb remembers your view mode and sort preferences separately for each page.`,-1),t[7]||=b(`img`,{src:ul,width:`680`,alt:`Screenshot of the RAWeb toolbar showing sort, view, filter, and search controls`,class:`screenshot`,height:`126`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[8]||=f(`<h2>View modes</h2><p>The <strong>View</strong> button in the toolbar lets you choose how resources are listed. Four view modes are available:</p><ul><li><a href="docs/view-modes/#view-card">Card</a></li><li><a href="docs/view-modes/#view-grid">Grid</a></li><li><a href="docs/view-modes/#view-tile">Tile</a></li><li><a href="docs/view-modes/#view-list">List</a></li></ul><h3 id="view-card">Card</h3><p>The card view is the default for the <strong>Devices</strong> and <strong>Apps</strong> pages.</p><p>On the <strong>Devices</strong> page, each desktop is shown as a large card with its wallpaper image in the background.</p>`,6),t[9]||=b(`img`,{src:dl,width:`680`,alt:`Screenshot of the Devices page in card view showing desktop cards with wallpaper backgrounds`,class:`screenshot`,height:`334`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[10]||=b(`p`,null,[w(`On the `),b(`strong`,null,`Apps`),w(` page, each app is shown as a card with the app’s icon and name.`)],-1),t[11]||=b(`img`,{src:fl,width:`680`,alt:`Screenshot of the Apps page in card view`,class:`screenshot`,height:`334`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[12]||=b(`h3`,{id:`view-grid`},`Grid`,-1),b(`p`,null,[t[1]||=w(`The grid view displays resources as compact rectangular tiles arranged in a grid. This mode fits more resources on screen at once and is the default for the `,-1),t[2]||=b(`strong`,null,`Apps and desktops`,-1),t[3]||=w(` page when `,-1),E(n,{to:`/docs/simple-mode/`},{default:N(()=>[...t[0]||=[w(`simple mode`,-1)]]),_:1}),t[4]||=w(` is enabled.`,-1)]),t[13]||=b(`img`,{src:pl,width:`680`,alt:`Screenshot of the Apps page in grid view`,class:`screenshot`,height:`334`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[14]||=b(`h3`,{id:`view-tile`},`Tile`,-1),t[15]||=b(`p`,null,`The tile view shows resources as horizontal rectangular tiles that are vertically shorter than the card view and horizontally wider. The resource icon appears on the left, followed by the resource name and terminal server. The context menu button appears on the right. This view is similar to the tiles view in File Explorer on Windows.`,-1),t[16]||=b(`img`,{src:ml,width:`680`,alt:`Screenshot of the Apps page in tile view`,class:`screenshot`,height:`334`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[17]||=b(`h3`,{id:`view-list`},`List`,-1),t[18]||=b(`p`,null,`The list view is the same as the tile view, but the width of the tile is expanded to fill the width of the page. This view is useful if you have many resources with long names.`,-1),t[19]||=b(`img`,{src:hl,width:`680`,alt:`Screenshot of the Apps page in list view showing resources in a single-column list`,class:`screenshot`,height:`334`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[20]||=f(`<h2>Sorting</h2><p>Click the <strong>Sort</strong> button to change the order in which resources appear. You can sort by:</p><table><thead><tr><th>Option</th><th>Description</th></tr></thead><tbody><tr><td><strong>Name</strong></td><td>Alphabetically by the resource’s display name (default)</td></tr><tr><td><strong>Terminal server</strong></td><td>Alphabetically by the name of the first terminal server the resource is hosted on</td></tr><tr><td><strong>Date modified</strong></td><td>By when the resource was last updated on the server</td></tr></tbody></table><p>Each sort option can be set to <strong>Ascending</strong> or <strong>Descending</strong> order.</p><h2>Filtering by terminal server</h2><p>If your RAWeb instance has resources from more than one terminal server, a <strong>Terminal servers</strong> button will appear in the toolbar. Click it to open a dropdown where you can select one or more terminal servers. Only resources hosted on the selected servers will be shown.</p><p>When all servers are selected (the default), all resources are shown and the filter menu displays a checkmark next to <strong>All terminal servers</strong>.</p><h2>Searching</h2><p>The search box in the toolbar filters the resource list in real time as you type. RAWeb matches your search text against resource names and terminal server hostnames.</p><p>Clear the search box to show all resources again.</p>`,10)])}}},xl=e({default:()=>Tl,nav_title:()=>wl,title:()=>Cl}),Sl={class:`markdown-body`},Cl=`Waking a device over the network (Wake-on-LAN)`,wl=`Wake a device`,Tl={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Waking a device over the network (Wake-on-LAN)`,nav_title:`Wake a device`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`RouterLink`);return z(),v(`div`,Sl,[t[4]||=f(`<p>A device that is asleep or powered off cannot accept a remote desktop connection. Wake-on-LAN lets you start that device from RAWeb without being in the same room as it.</p><p>When you attempt to wake a device, RAWeb asks the server to broadcast a small network message, called a <em>magic packet</em>, that tells the device’s network adapter to power the machine on.</p><p>Waking a device is a separate step from connecting to it. Wake the device first, give it a minute or two to finish starting up, and then connect as you normally would.</p><h2>Waking a device</h2><ol><li>Go to the <strong>Devices</strong> or <strong>Apps</strong> page and find the resource you want to wake.</li><li>Click the <strong>more options</strong> button (•••) on the resource card to open the context menu.</li><li>Click <strong>Wake up</strong>.</li><li>If the resource is available from more than one terminal server and more than one of them can wake a device, RAWeb asks which one to wake. Select a terminal server and click <strong>Just once</strong>.</li></ol><p>RAWeb tells you whether the signal was sent successfully. A confirmation only means that RAWeb broadcast the <em>magic packet</em> onto the network, not whether the device actually woke up. Devices do not send a message back to RAWeb when they wake. If the device is configured to wake from the network, it will usually be ready to accept connections within a minute or two.</p>`,6),E(n,null,{default:N(()=>[...t[0]||=[b(`p`,null,`If you connect too soon and the connection fails, wait a little longer and try again. A device that has been fully powered off takes longer to become available than one that was only asleep.`,-1)]]),_:1}),t[5]||=f(`<h2>When the Wake up option is available</h2><p>The <strong>Wake up</strong> option only appears when your administrator has published the resource as a managed resource and configured Wake-on-LAN for it. It appears for both devices and apps because an app still runs on a machine that may need to be woken before you can use it.</p><p>You will not see the option on every resource. If it is missing for a device you would like to wake, ask your administrator whether Wake-on-LAN can be configured for it.</p><p>When a resource is available from more than one terminal server, Wake-on-LAN is configured separately for each of them. RAWeb only offers the terminal servers that can actually wake a device, so the list you are asked to choose from may be shorter than the list you see when connecting.</p><h2>If the device does not wake up</h2><p>RAWeb can only report whether it managed to send the signal, so most problems show up either as an error message or as a device that stays unreachable. Common causes are:</p><ul><li><strong>The device is not configured to wake from the network.</strong> Wake-on-LAN has to be enabled in the device’s firmware and network adapter settings. This is something your administrator sets up on the device itself.</li><li><strong>The device is on a different network than the RAWeb server.</strong> The wake-up signal is a broadcast, and broadcasts usually do not travel between networks. A device in another office or behind another router often cannot be reached this way.</li><li><strong>The device is fully disconnected from power.</strong> Wake-on-LAN needs the network adapter to keep a small amount of power available. It cannot start a device that is unplugged, nor a laptop that is shut down and out of battery.</li><li><strong>The configured MAC address is wrong.</strong> The signal is addressed to a specific network adapter. If the device has been replaced, or the address was entered for the wrong adapter, the signal reaches the network but nothing responds to it.</li></ul>`,7),b(`p`,null,[t[2]||=w(`If waking a device consistently fails, contact your administrator. They can check the `,-1),E(r,{to:`/docs/publish-resources/#wake-on-lan`},{default:N(()=>[...t[1]||=[w(`Wake-on-LAN configuration`,-1)]]),_:1}),t[3]||=w(` for the resource.`,-1)])])}}},El=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/client-video-B07BLuIt.webp`,Dl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/connection-open-setting-Dr5m4sVH.webp`,Ol=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/keyboard-layout-picker-BPgBmaZU.webp`,kl=e({default:()=>Nl,nav_title:()=>Ml,title:()=>jl}),Al={class:`markdown-body`},jl=`Access resources via the web client`,Ml=`Using the web client`,Nl={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Access resources via the web client`,nav_title:`Using the web client`}}),(e,t)=>{let n=Q(`InfoBar`),r=Q(`RouterLink`);return z(),v(`div`,Al,[t[9]||=b(`p`,null,`If your administrator has enabled the built-in web client, you may access all devices and RemoteApps directly from a web browser. No additional software is required on the client device.`,-1),E(n,{severity:`attention`},{default:N(()=>[...t[0]||=[w(` The web client is a newer addition to RAWeb and is still considered experimental. While it is functional for many use cases, some features may be missing or infeasible to implement. For users who require a more stable experience, we recommend using a dedicated remote desktop client instead. `,-1)]]),_:1}),t[10]||=b(`img`,{src:El,width:`824`,alt:``,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`584`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[11]||=f(`<p>Jump to a section:</p><ul><li><a href="docs/web-client/#access-the-web-client">Access the web client</a></li><li><a href="docs/web-client/#features-of-the-web-client">Features of the web client</a><ul><li><a href="docs/web-client/#not-supported">Unsupported features</a></li></ul></li><li><a href="docs/web-client/#control-where-connections-open">Control where connections open</a></li><li><a href="docs/web-client/#server-keyboard-layout">Choosing a server keyboard layout</a></li><li><a href="docs/web-client/#troubleshooting">Troubleshooting</a></li></ul><h2 id="access-the-web-client">Access the web client</h2><ol><li>To access the web client, open a web browser and navigate to the RAWeb server’s URL.</li><li>If necessary, sign in with your credentials.</li><li>Navigate the <strong>devices</strong> list or <strong>apps</strong> list to find the resource you wish to access.</li><li>Click on the device or app to start a connection. <ul><li>For some views, you may need to click the <strong>Connect</strong> button instead of clicking anywhere on the device or app.</li><li>By default, the web client will launch the connection in a new window.</li></ul></li></ol>`,4),E(n,{title:`Pop-up blockers`},{default:N(()=>[...t[1]||=[w(` If your browser has a pop-up blocker enabled, you may need to allow pop-ups from the RAWeb server's URL for connections to open in a new window. `,-1)]]),_:1}),t[12]||=f(`<h2 id="features-of-the-web-client">Features of the web client</h2><ul><li><strong>No client software required</strong><ul><li>Access resources from any modern web browser without installing additional software.</li></ul></li><li><strong>Automatically adjust display size</strong><ul><li>The web client automatically adjusts the display resolution to fit your browser window when you resize it.</li></ul></li><li><strong>Connect to RemoteApps and full desktops</strong></li><li><strong>Basic clipboard support</strong><ul><li>Copy and paste text between your local device and the remote session.</li></ul></li><li><strong>Speaker output redirection</strong></li><li><strong>Access connections from anywhere</strong><ul><li>The web client is a proxy between your browser and the terminal server. As long as the RAWeb server can access the terminal server, you can connect from any location where you can reach the RAWeb server.</li></ul></li></ul><h3 id="not-supported">Not supported</h3><ul><li><strong>File transfer</strong>: The web client does not support file transfer between the local device and the remote session.</li><li><strong>Microphone redirection</strong>: The web client does not support microphone input from the local device to the remote session.</li><li><strong>USB redirection</strong>: The web client does not support USB device redirection.</li><li><strong>Advanced clipboard features</strong>: The web client only supports basic text clipboard functionality and does not support images or files.</li><li><strong>Insecure connections</strong>: The web client can only connect to terminal servers with Network-Level Authentication (NLA) enabled.</li><li><strong>Multiple monitors</strong>: The web client does not support multiple monitor setups.</li></ul><h2 id="control-where-connections-open">Control where connections open</h2><p>By default, connections launched from the web client will open in a new browser window. You can change this behavior to open connections in the same window instead.</p><ol><li>On the web app, navigate to the <strong>Settings</strong> page. <ul><li>This is usually accessible via the gear icon present in the navigation rail. If you do not have a navigation rail, look for the icon in the titlebar.</li></ul></li><li>In the <strong>Web client display method</strong> section, toggle the switch for <strong>Open web client connections in a new window</strong>.</li></ol>`,7),E(n,{severity:`attention`},{default:N(()=>[...t[2]||=[w(` If the option is disabled, contact your administrator. They may have enforced the setting via a policy. `,-1)]]),_:1}),E(n,{title:`Pop-up blockers`},{default:N(()=>[...t[3]||=[w(` If your browser has a pop-up blocker enabled, you may need to allow pop-ups from the RAWeb server's URL for connections to open in a new window. `,-1)]]),_:1}),t[13]||=b(`img`,{src:Dl,width:`824`,alt:`Web client setting to control whether connections open in a new window or the same window.`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`583`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[14]||=b(`h2`,{id:`server-keyboard-layout`},`Choosing a server keyboard layout`,-1),t[15]||=b(`p`,null,`When using the web client, we need to translate the key presses from your local keyboard to the layout configured on the terminal server. If the layout is wrong, some keys may produce the wrong character. Native RDP clients are able to skip this step because they can send a full copy of the client keyboard layout to the terminal server. This is not possible in the web client due to browser restrictions.`,-1),t[16]||=b(`p`,null,`The first time you connect to a resource through the web client, you may be asked to choose the keyboard layout configured on the terminal server.`,-1),t[17]||=b(`img`,{src:Ol,width:`400`,alt:`Dialog for choosing the server keyboard layout in the web client.`,style:{border:`1px solid var(--wui-card-stroke-default)`,"border-radius":`var(--wui-control-corner-radius)`},height:`464`,xmlns:`http://www.w3.org/1999/xhtml`},null,-1),t[18]||=b(`ol`,null,[b(`li`,null,`In the list, select the layout that matches the terminal server’s keyboard layout, not the layout of the device from which you are connecting.`),b(`li`,null,[w(`Choose one of the following: `),b(`ul`,null,[b(`li`,null,[b(`strong`,null,`Just once`),w(` – uses the layout for this connection only. You will be asked again next time.`)]),b(`li`,null,[b(`strong`,null,`Always`),w(` – remembers the layout in this browser so you are not asked again for this resource.`)])])])],-1),E(n,{severity:`information`,title:`Tip`},{default:N(()=>[...t[4]||=[b(`p`,null,[w(`If you are not sure which layout to choose, pick `),b(`strong`,null,`All other unicode layouts`),w(` and select `),b(`strong`,null,`Just once`),w(`. Once you are connected, navigate to the `),b(`a`,{href:`ms-settings:regionlanguage`},[b(`strong`,null,`Language & region`)]),w(` page in the settings app to check the terminal server’s keyboard layout.`)],-1)]]),_:1}),t[19]||=b(`p`,null,`Your choice is only remembered in your web browser. If you connect from a different browser or device, you will be asked again.`,-1),t[20]||=b(`h3`,null,`Changing the layout later`,-1),t[21]||=b(`p`,null,`If you picked the wrong layout, you can change it without leaving the session:`,-1),t[22]||=b(`ol`,null,[b(`li`,null,`While connected, click the keyboard icon the web client’s titlebar.`),b(`li`,null,[w(`Choose a different layout from the list, then click `),b(`strong`,null,`Just once`),w(` or `),b(`strong`,null,`Always`),w(`.`)])],-1),E(n,{severity:`caution`,title:`This will reconnect your session`},{default:N(()=>[...t[5]||=[b(`p`,null,`Applying a different keyboard layout requires reconnecting. In some cases, unsaved work in the remote session may be lost.`,-1)]]),_:1}),t[23]||=f(`<p>Picking <strong>Just once</strong> after previously choosing <strong>Always</strong> clears the remembered choice.</p><h3>When you are not asked</h3><p>Some resources may never prompt for a keyboard layout because the layout is already known:</p><ul><li><strong>Registry RemoteApps and the built-in desktop</strong> run on the RAWeb server itself, so the server automatically detects and uses its own keyboard layout.</li><li><strong>Managed RemoteApps and desktops</strong> can have a server keyboard layout configured by an administrator. If one is set, it is used automatically and you are not prompted.</li></ul><h3>If keys produce the wrong characters</h3><p>If you chose a layout and some keys still produce the wrong character (or nothing happens), the layout you picked may not actually match the terminal server or the terminal server’s layout may not be one the web client supports. Next time you choose a keyboard layout choose the <strong>All other unicode layouts</strong> option. Most keyboards are able to transmit unicode characters for standard keys. Special keys may not be transmitted with this option.</p>`,6),b(`p`,null,[t[7]||=w(`If the problem continues, ask your administrator to check the `,-1),E(r,{to:`/docs/publish-resources/#server-keyboard-layout`},{default:N(()=>[...t[6]||=[w(`server keyboard layout configured for the resource`,-1)]]),_:1}),t[8]||=w(`.`,-1)]),t[24]||=b(`h2`,{id:`troubleshooting`},`Troubleshooting`,-1),t[25]||=b(`p`,null,`If you encounter issues using the web client, consider the following troubleshooting steps:`,-1),t[26]||=b(`ul`,null,[b(`li`,null,[b(`strong`,null,`Ensure your browser is supported`),w(`: The web client requires a modern web browser that supports WebSockets and HTML5 features. Supported browsers include the latest versions of Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari.`)]),b(`li`,null,[b(`strong`,null,`Download the RDP file and check if you can connect using a different RDP client`),w(`: If you are unable to connect using the web client, try downloading the RDP file for the resource and opening it with a different RDP client, such as the Microsoft Remote Desktop app. This can help determine if the issue is specific to the web client or a broader connectivity problem. If you normally must connect to a VPN before you can reach a terminal server on your local device, note that your administrator must configure the device that hosts RAWeb to connect to the VPN as well.`)])],-1),t[27]||=b(`p`,null,[w(`The web client is a newer addition to RAWeb, so there may be occasional issues. If you continue to experience problems, contact your administrator for further assistance, and work with them to `),b(`a`,{href:`https://github.com/kimmknight/raweb/issues`,target:`_blank`,rel:`noopener noreferrer`},`file a bug report`),w(` if necessary.`)],-1)])}}},Pl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/c5501233-6ef0-48b4-b10d-026139d90c0f-sfGg2XBD.png`,Fl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/f4551b21-bea4-42bd-9bf0-be728d3d2d39-f-5tD707.png`,Il=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/6d3eccd5-eb60-4573-9d09-ec178aa95dbc-CoTG_lda.png`,Ll=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/f3f997d2-3bbe-4965-b3ec-675a5565111c-CkA7oWqf.png`,Rl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/bde8567d-dbff-47d7-81f1-695de517d01e-BixqZTW4.png`,zl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/d69d8074-78a2-4774-8ba0-9e1a08d083f0-Bl6qCYae.png`,Bl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/e84cb7e8-48ff-4d82-bfee-d49c682a2fd6-DXc5-NN1.png`,Vl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/12967053-a025-4ec8-ac56-ebd4d5da109c-DiB2bNLw.png`,Hl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/3b838293-83f5-4016-b828-761beefb3179-C0GA9lgq.png`,Ul=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/e3584a4e-ebdf-4707-a299-5604538af954-CQObtZEO.png`,Wl=`/deploy-preview/dependabot/npm_and_yarn/frontend/node-forge-1.4.4/lib/assets/3594cd9d-d108-46fc-bade-f535449746cc-BCNH5cpm.png`,Gl=e({default:()=>Yl,nav_title:()=>Jl,title:()=>ql}),Kl={class:`markdown-body`},ql=`Access RAWeb resources as a workspace`,Jl=`Access via Windows App`,Yl={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Access RAWeb resources as a workspace`,nav_title:`Access via Windows App`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`InfoBar`);return z(),v(`div`,Kl,[t[11]||=b(`p`,null,`In addition to accessing resources from the RAWeb web interface, you can also access resources via:`,-1),t[12]||=b(`ul`,null,[b(`li`,null,`RemoteApp and Desktop Connections (RADC) on Windows`),b(`li`,null,`Workspaces in Windows App (formerly Microsoft Remote Desktop) on macOS, Android, iOS, and iPadOS`)],-1),E(r,{severity:`caution`,title:`Caution`},{default:N(()=>[t[2]||=w(` This feature will only work if RAWeb is using an SSL certificate that is trusted on every device that attempts to access the resources in RAWeb. `,-1),t[3]||=b(`br`,null,null,-1),t[4]||=w(` Refer to `,-1),E(n,{to:`/docs/security/error-5003`},{default:N(()=>[...t[0]||=[w(`Trusting the RAWeb server`,-1)]]),_:1}),t[5]||=w(` for more details and instructions for using a trusted SSL certificate. `,-1),t[6]||=b(`br`,null,null,-1),t[7]||=w(` We recommend `,-1),E(n,{to:`/docs/security/error-5003#option-2`},{default:N(()=>[...t[1]||=[w(`using a certificate from a globally trusted certificate authority`,-1)]]),_:1}),t[8]||=w(`. `,-1)]),_:1}),t[13]||=f(`<h2 id="workspace-url">Identify your workspace URL or email address</h2><p>Before you can add RAWeb’s resources to RADC or Windows App, you need to know the URL for the workspace. Follow these instructions for finding your workspace URL.</p><ol><li>Navigate to your RAWeb installation’s web interface from the device with RADC or Windows App. <em>This step is important; if you cannot access the web interface from the device with RADC or Windows App, your workspace URL will not work.</em></li><li>Sign in to RAWeb.</li><li>Navigate to RAWeb settings. <ul><li>For most users, access settings by clicking or tapping <strong>Settings</strong> in the bottom-left corner of the screen.</li><li>If you or your administrator have configured RAWeb to use <em>simple mode</em>, click or tap the settings icon next to your username in the top-right area of the titlebar.</li></ul></li><li>In the <strong>Workspace URL</strong> section, click or tap <strong>Copy workspace URL</strong> or <strong>Copy workspace email</strong>. Use this URL or email address when adding a workspace. <br> <em>For information about email-based workspace discovery, refer to <a href="https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/rds-email-discovery" target="_blank" rel="noopener noreferrer">the documentation on Microsoft Learn</a> and <a href="https://github.com/kimmknight/raweb/pull/129" target="_blank" rel="noopener noreferrer">PR#129</a>.</em><ul><li>If you do not see the <strong>Workspace URL</strong> section, your administrator disabled it via policy. Contact your administrator for assistance.</li></ul></li></ol><p>Now, jump to one of the follow sections based on which device you are using:</p><ul><li><a href="docs/workspaces/#windows-radc">Windows via RemoteApp and Desktop Connections</a></li><li><a href="docs/workspaces/#macos">macOS via Windows App</a></li><li><a href="docs/workspaces/#android">Android via Windows App</a></li><li><a href="docs/workspaces/#ios-and-ipados">iOS and iPadOS via Windows App</a></li></ul>`,5),E(r,{severity:`attention`,title:`Note`},{default:N(()=>[...t[9]||=[w(` Windows App on Windows does not support adding workspaces via URL or email address. `,-1),b(`br`,null,null,-1),w(` Instead, use RemoteApp and Desktop Connections. `,-1)]]),_:1}),t[14]||=b(`h2`,{id:`windows-radc`},`Windows via RemoteApp and Desktop Connections`,-1),t[15]||=b(`ol`,null,[b(`li`,null,[w(`Right click the Start menu (or press the Windows key + X) and choose `),b(`strong`,null,`Run`),w(`.`)]),b(`li`,null,[w(`In the `),b(`strong`,null,`Run`),w(` dialog, type `),b(`em`,null,`control.exe`),w(`. Click `),b(`strong`,null,`OK`),w(`. `),b(`strong`,null,`Control Panel`),w(` will open.`),b(`br`),b(`img`,{width:`380`,src:Pl,height:`225`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`If needed, change the view from `),b(`strong`,null,`Category`),w(` to `),b(`strong`,null,`Small icons`),w(` or `),b(`strong`,null,`Large icons`),w(`.`),b(`br`),b(`img`,{width:`830`,src:Fl,height:`442`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Click `),b(`strong`,null,`RemoteApp and Desktop Connections`),w(` in the list.`),b(`br`),b(`img`,{width:`830`,src:Il,height:`489`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`On the left side, click `),b(`strong`,null,`Access RemoteApp and desktops`),w(`.`),b(`br`),b(`img`,{width:`830`,src:Ll,height:`236`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Access RemoteApp and desktops`),w(` window, enter the `),b(`a`,{href:`docs/workspaces/#workspace-url`},`workspace URL or email address`),w(`. Click `),b(`strong`,null,`Next`),w(` to continue to the next step.`),b(`br`),b(`img`,{width:`586`,src:Rl,height:`521`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`Review the information. Then, click `),b(`strong`,null,`Next`),w(` to connect.`)]),b(`li`,null,[w(`You will see an `),b(`strong`,null,`Adding connection resources`),w(` message. During this step, resources and icons are downloaded from RAWeb. Depending on the number of resources, this may take a while. `),b(`ul`,null,[b(`li`,null,[w(`If you see a `),b(`strong`,null,`Windows Security`),w(` dialog with the message `),b(`em`,null,`Your credentials did not work`),w(`, enter the credentials you use to sign in to the RAWeb web interface.`),b(`br`),b(`img`,{width:`586`,src:zl,height:`521`,xmlns:`http://www.w3.org/1999/xhtml`}),b(`br`),b(`img`,{width:`456`,src:Bl,height:`380`,xmlns:`http://www.w3.org/1999/xhtml`})])])]),b(`li`,null,[w(`If the connection succeeded, you will see a message indicating the connection name and URL and the programs and desktops that have been added to the Start menu.`),b(`br`),w(`Windows will periodically update the connection. You may also manually force the connection to update via the control panel.`),b(`br`),b(`img`,{width:`586`,src:Vl,height:`521`,xmlns:`http://www.w3.org/1999/xhtml`})])],-1),E(r,{title:`Note`},{default:N(()=>[...t[10]||=[b(`p`,null,[w(`By default, Windows will update the connection at 12:00 AM every day for any user currently signed in to the device. You can increase the frequency or add custom triggers (e.g. on device unlock) by editing the task in `),b(`strong`,null,`Task Scheduler`),w(`:`)],-1),b(`ol`,null,[b(`li`,null,[w(`Open `),b(`strong`,null,`Task Scheduler`),w(` on the client device.`)]),b(`li`,null,[w(`Expand `),b(`strong`,null,`Task Scheduler Library » Microsoft » Windows » RemoteApp and Desktop Connections Update » <username>`),w(`.`)]),b(`li`,null,[w(`Double click the `),b(`strong`,null,`Update connections`),w(` task`)]),b(`li`,null,[w(`Switch to the `),b(`strong`,null,`Triggers`),w(` tab.`)]),b(`li`,null,`Create and save a new trigger.`)],-1)]]),_:1}),t[16]||=b(`h2`,{id:`macos`},`macOS via Windows App`,-1),t[17]||=b(`ol`,null,[b(`li`,null,[w(`Install `),b(`a`,{href:`https://apps.apple.com/us/app/windows-app/id1295203466`,target:`_blank`,rel:`noopener noreferrer`},`Windows App from the App Store`),w(`.`)]),b(`li`,null,[w(`Open `),b(`strong`,null,`Windows App`),w(`.`)]),b(`li`,null,[w(`In the menu bar, choose `),b(`strong`,null,`Connections > Add Workspace…`),w(`.`),b(`br`),b(`img`,{width:`477`,src:Hl,height:`326`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`In the `),b(`strong`,null,`Add Workspace`),w(` sheet, enter the `),b(`a`,{href:`docs/workspaces/#workspace-url`},`workspace URL or email address`),w(`. Change `),b(`strong`,null,`Credentials`),w(` to the credentials you use when you sign in to the RAWeb web interface. Click `),b(`strong`,null,`Add`),w(` to add the workspace.`),b(`br`),b(`img`,{width:`500`,src:Ul,height:`401`,xmlns:`http://www.w3.org/1999/xhtml`})]),b(`li`,null,[w(`You will see a `),b(`strong`,null,`Setting up workspace…`),w(` message. During this step, resources and icons are downloaded from RAWeb. Depending on the number of resources, this may take a while.`),b(`br`),b(`img`,{width:`500`,src:Wl,height:`164`,xmlns:`http://www.w3.org/1999/xhtml`})])],-1),t[18]||=f(`<p>If the connection succeeded, you will see your apps and devices included in Windows App.</p><h2 id="android">Android via Windows App</h2><ol><li>Install <a href="https://play.google.com/store/apps/details?id=com.microsoft.rdc.androidx" target="_blank" rel="noopener noreferrer">Windows App from the Play Store</a>.</li><li>Open <strong>Windows App</strong>.</li><li>Tap the <strong>+</strong> button in the top-right corner of the app.</li><li>Choose <strong>Workspace</strong>.</li><li>In the <strong>Add Workspace</strong> dialog, enter the <a href="docs/workspaces/#workspace-url">workspace URL or email address</a>. Change <strong>User account</strong> to the credentials you use when you sign in to the RAWeb web interface. Tap <strong>Next</strong> to add the workspace.</li><li>You will see a <strong>Setting up workspace…</strong> message. During this step, resources and icons are downloaded from RAWeb. Depending on the number of resources, this may take a while.</li></ol><h2 id="ios-and-ipados">iOS and iPadOS via Windows App</h2><ol><li>Install <a href="https://apps.apple.com/my/app/windows-app-mobile/id714464092" target="_blank" rel="noopener noreferrer">Windows App Mobile from the App Store</a>.</li><li>Open <strong>Windows App</strong>.</li><li>Tap the <strong>+</strong> button in the top-right corner of the app.</li><li>Choose <strong>Workspace</strong>.</li><li>In the <strong>Add Workspace</strong> sheet, enter the <a href="docs/workspaces/#workspace-url">workspace URL or email address</a>. Change <strong>Credentials</strong> to the credentials you use when you sign in to the RAWeb web interface. Tap <strong>Next</strong> to add the workspace.</li><li>You will see a <strong>Setting up workspace…</strong> message. During this step, resources and icons are downloaded from RAWeb. Depending on the number of resources, this may take a while.</li></ol>`,5)])}}},Xl=e({default:()=>eu,nav_title:()=>$l,title:()=>Ql}),Zl={class:`markdown-body`},Ql=`Get started with RAWeb`,$l=`Get started`,eu={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`Get started with RAWeb`,nav_title:`Get started`}}),(e,t)=>{let n=Q(`RouterLink`),r=Q(`CodeBlock`);return z(),v(`div`,Zl,[b(`p`,null,[t[1]||=w(`The easiest way to get started with RAWeb is to install it with our installation script. Before you install RAWeb, review our `,-1),E(n,{to:`/docs/supported-environments`},{default:N(()=>[...t[0]||=[w(`supported environments documentation`,-1)]]),_:1}),t[2]||=w(`. Follow the steps below:`,-1)]),b(`ol`,null,[t[12]||=b(`li`,null,[b(`p`,null,[b(`strong`,null,`Open PowerShell as an administrator`),b(`br`),w(` Press the Windows key + X, then select PowerShell (Administrator) or Terminal (Administrator).`)])],-1),b(`li`,null,[t[3]||=b(`p`,null,[b(`strong`,null,[w(`Copy and paste the code below`),b(`sup`,{class:`footnote-ref`},[b(`a`,{href:`docs/get-started/#fn1`,id:`fnref1`},`[1]`)]),w(`, then press enter.`)])],-1),E(r,{code:`irm https://github.com/kimmknight/raweb/releases/latest/download/install.ps1 | iex
`})]),b(`li`,null,[t[6]||=b(`p`,null,[b(`strong`,null,`Follow the prompts.`)],-1),E(g($),{severity:`caution`,title:`Caution`},{default:N(()=>[...t[4]||=[w(` The installer will retrieve the pre-built version of RAWeb from the latest release and install it to `,-1),b(`code`,null,`C:\\Program Files\\RAWeb`,-1),w(`. `,-1),b(`br`,null,null,-1),w(` Refer to `,-1),b(`a`,{href:`https://github.com/kimmknight/raweb/releases/latest`,target:`_blank`,rel:`noopener noreferrer`},`the release page`,-1),w(` for more details. `,-1)]]),_:1}),E(g($),{severity:`attention`,title:`Note`},{default:N(()=>[...t[5]||=[w(` If Internet Information Services (IIS) or other required components are not already installed, the RAWeb installer will retrieve and install them. `,-1)]]),_:1})]),b(`li`,null,[b(`p`,null,[t[8]||=b(`strong`,null,`Install web client prerequisites.`,-1),t[9]||=b(`br`,null,null,-1),t[10]||=w(` If you plan to use the web client connection method, follow the instructions in our `,-1),E(n,{to:`/docs/web-client/prerequisites`},{default:N(()=>[...t[7]||=[w(`web client prerequisites documentation`,-1)]]),_:1}),t[11]||=w(` to install and configure the required software.`,-1)])])]),t[22]||=b(`p`,null,[w(`To install other versions, visit the `),b(`a`,{href:`https://github.com/kimmknight/raweb/releases`,target:`_blank`,rel:`noopener noreferrer`},`the releases page`),w(` on GitHub.`)],-1),t[23]||=b(`h2`,null,`Using RAWeb`,-1),t[24]||=b(`p`,null,[w(`By default, RAWeb is available at `),b(`a`,{href:`https://127.0.0.1/RAWeb`,target:`_blank`,rel:`noopener noreferrer`},`https://127.0.0.1/RAWeb`),w(`. To access RAWeb from other computers on your local network, replace 127.0.0.1 with your host PC or server’s name. To access RAWeb from outside your local network, expose port 443 and replace 127.0.0.1 with your public IP address.`)],-1),b(`p`,null,[t[14]||=w(`To add resources to the RAWeb interface, `,-1),E(n,{to:`/docs/publish-resources`},{default:N(()=>[...t[13]||=[w(`refer to Publishing RemoteApps and Desktops`,-1)]]),_:1}),t[15]||=w(`.`,-1)]),t[25]||=b(`p`,null,`Refer to the guides in this wiki’s sidebar for more information about using RAWeb. In particular:`,-1),b(`ul`,null,[b(`li`,null,[E(n,{to:`/docs/authentication/sign-in/`},{default:N(()=>[...t[16]||=[w(`Sign in to RAWeb`,-1)]]),_:1})]),b(`li`,null,[E(n,{to:`/docs/connection-methods/`},{default:N(()=>[...t[17]||=[w(`Connection methods for accessing remote resources`,-1)]]),_:1})]),b(`li`,null,[E(n,{to:`/docs/properties/`},{default:N(()=>[...t[18]||=[w(`View connection properties for a RemoteApp or desktop`,-1)]]),_:1})]),b(`li`,null,[E(n,{to:`/docs/view-modes/`},{default:N(()=>[...t[19]||=[w(`View modes, sorting, and filtering`,-1)]]),_:1})]),b(`li`,null,[E(n,{to:`/docs/favorites/`},{default:N(()=>[...t[20]||=[w(`Favorites`,-1)]]),_:1})]),b(`li`,null,[E(n,{to:`/docs/web-client/`},{default:N(()=>[...t[21]||=[w(`Access resources via the web client`,-1)]]),_:1})])]),t[26]||=f(`<hr class="footnotes-sep"><section class="footnotes"><ol class="footnotes-list"><li id="fn1" class="footnote-item"><p>If you are attempting to install RAWeb on Windows Server 2016, you may need to enable TLS 1.2. In PowerShell, run <code>[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12</code>. <a href="docs/get-started/#fnref1" class="footnote-backref">↩︎</a></p></li></ol></section>`,2)])}}},tu=e({default:()=>Su,title:()=>xu}),nu=Ve,ru=X,iu=k,au=I,ou=xe,su=ke,cu=W,lu=P,uu=M,du=Y,fu=Oe,pu=j,mu=q,hu=U,gu=A,_u=R,vu=K,yu=H,bu={class:`markdown-body`},xu=`RAWeb`,Su={__name:`index`,setup(e,{expose:t}){return t({frontmatter:{title:`RAWeb`}}),(e,t)=>{let n=Q(`RouterLink`);return z(),v(`div`,bu,[t[6]||=b(`p`,null,`A web interface and workspace provider for viewing and managing your RemoteApps and Desktops hosted on Windows 10, 11, and Server.`,-1),t[7]||=b(`p`,null,[w(`To set up RemoteApps on your PC without RAWeb, try `),b(`a`,{href:`https://github.com/kimmknight/remoteapptool`,target:`_blank`,rel:`noopener noreferrer`},`RemoteApp Tool`),b(`sup`,{class:`footnote-ref`},[b(`a`,{href:`docs/#fn1`,id:`fnref1`},`[1]`)]),w(`.`)],-1),t[8]||=b(`p`,null,[b(`a`,{href:`https://install.raweb.app/latest`,rel:`nofollow`},[b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:`https://install.raweb.app/buttons/download-and-install-raweb-primary-dark.svg`}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:`https://install.raweb.app/buttons/download-and-install-raweb-primary-light.svg`}),b(`img`,{src:`https://install.raweb.app/buttons/download-and-install-raweb-primary-light.svg`,alt:`Download and install the latest release`,height:`32`,xmlns:`http://www.w3.org/1999/xhtml`})])]),b(`a`,{href:`https://raweb.app/demo`,rel:`nofollow`},[b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:`https://install.raweb.app/buttons/open-online-demo-dark.svg`}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:`https://install.raweb.app/buttons/open-online-demo-light.svg`}),b(`img`,{src:`https://install.raweb.app/buttons/open-online-demo-light.svg`,alt:`Open online demo`,height:`32`,xmlns:`http://www.w3.org/1999/xhtml`})])])],-1),t[9]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:nu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:ru}),b(`img`,{src:X,alt:`A screenshot of the favorites page in RAWeb`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[10]||=f(`<h2>Features</h2><ul><li>A web interface for viewing and managing your RemoteApp and Desktop RDP connections <ul><li>Search the list of apps and devices</li><li>Favorite your most-used apps and devices for easy access</li><li>Sort apps and desktops by name, date modified, and terminal server</li><li>Stale-while-revalidate caching for fast load times</li><li>Progressive web app with <a href="https://github.com/WICG/window-controls-overlay/blob/main/explainer.md" target="_blank" rel="noopener noreferrer">window controls overlay</a> support</li><li>Download RDP files for your apps and devices, or directly launch them in Windows App or mstsc.exe<sup class="footnote-ref"><a href="docs/#fn2" id="fnref2">[2]</a></sup></li><li>Add, edit, and remove RemoteApps and desktops directly from the web interface.</li><li>Follows the style and layout of Fluent 2 (WinUI 3)</li></ul></li><li>Fully-compliant Workspace (webfeed) feature to place your RemoteApps and desktop connections in: <ul><li>The Start Menu of Windows clients</li><li>The Android/iOS/iPadOS/MacOS Windows app</li></ul></li><li>Web client connection method<sup class="footnote-ref"><a href="docs/#fn3" id="fnref3">[3]</a></sup></li><li>File type associations on webfeed clients</li><li>Different RemoteApps for different users and groups</li><li>A setup script for easy installation</li></ul><h2>Get started &amp; installation</h2>`,3),b(`p`,null,[t[1]||=w(`Refer to our `,-1),E(n,{to:`/docs/get-started`},{default:N(()=>[...t[0]||=[w(`get started guide`,-1)]]),_:1}),t[2]||=w(` for the easiest way to start using RAWeb.`,-1)]),b(`p`,null,[t[4]||=w(`Refer to our `,-1),E(n,{to:`/docs/installation#installation`},{default:N(()=>[...t[3]||=[w(`installation documentation`,-1)]]),_:1}),t[5]||=w(` for detailed instructions on installing RAWeb, including different installation methods such as non-interactive installation and manual installation in IIS.`,-1)]),t[11]||=b(`h2`,null,`Screenshots`,-1),t[12]||=b(`p`,null,`A web interface for your RemoteApps and desktops:`,-1),t[13]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:iu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:au}),b(`img`,{src:I,alt:`A screenshot of the apps page in RAWeb`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[14]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:ou}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:su}),b(`img`,{src:ke,alt:`A screenshot of the devices page in RAWeb`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[15]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:cu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:lu}),b(`img`,{src:P,alt:`A screenshot of the settings page in RAWeb`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[16]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:uu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:du}),b(`img`,{src:Y,alt:`A screenshot of the terminal server picker dialog in RAWeb, which appears when selecting an app that exists on multiple hosts`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[17]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:fu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:pu}),b(`img`,{src:j,alt:`A screenshot of the connection method picker dialog in RAWeb, which appears when selecting an app or desktop if there are multiple connection methods permitted. Common connection methods are download an RDP file, launch via rdp://, and connection in browser.`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[18]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:mu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:hu}),b(`img`,{src:U,alt:`A screenshot of the properties dialog in RAWeb, which shows the contents of the RDP file`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[19]||=b(`p`,null,`Add and edit RemoteApps and desktops directly from the web interface:`,-1),t[20]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:gu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:_u}),b(`img`,{src:R,alt:`A screenshot of the app discovery dialog in RAWeb, which shows the installed apps on the host server and allows you to add them to RAWeb`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[21]||=b(`picture`,null,[b(`source`,{media:`(prefers-color-scheme: dark)`,srcset:vu}),b(`source`,{media:`(prefers-color-scheme: light)`,srcset:yu}),b(`img`,{src:H,alt:`A screenshot of the desktop editor dialog in RAWeb, which allows you to edit the appearance, folder, security, and RDP file settings for a desktop connection in RAWeb`,height:`532`,xmlns:`http://www.w3.org/1999/xhtml`})],-1),t[22]||=f(`<p>Webfeed puts RemoteApps in Windows client Start Menu:</p><p><img src="https://github.com/kimmknight/raweb/wiki/images/screenshots/windows-webfeed-sm.png" alt=""></p><p>Android RD Client app subscribed to the webfeed/workspace:</p><p><img src="https://github.com/kimmknight/raweb/wiki/images/screenshots/android-workspace-sm.jpg" alt=""></p><h2>Translations</h2><p>Please follow the instructions at <a href="https://github.com/kimmknight/raweb/blob/master/TRANSLATING.md" target="_blank" rel="noopener noreferrer">TRANSLATING.md</a> to add or update translations.</p><hr class="footnotes-sep"><section class="footnotes"><ol class="footnotes-list"><li id="fn1" class="footnote-item"><p>If RemoteApp Tool is on the same device as RAWeb, enable TSWebAccess for each app that should appear in RAWeb. If on a different device, export RDP files and icons and follow <a href="https://raweb.app/docs/publish-resources/" target="_blank" rel="noopener noreferrer">the instructions</a> to add them to RAWeb. <a href="docs/#fnref1" class="footnote-backref">↩︎</a></p></li><li id="fn2" class="footnote-item"><p>Directly launching apps and devices requires additional software. <br> On <strong>Windows</strong>, install the <a href="https://apps.microsoft.com/detail/9N1192WSCHV9?hl=en-us&amp;gl=US&amp;ocid=pdpshare" target="_blank" rel="noopener noreferrer">Remote Desktop Protocol Handler</a> app from the Microsoft Store or install it with WinGet (<code>winget install &quot;RDP Protocol Handler&quot; --source msstore</code>). <br> On <strong>macOS</strong>, install <a href="https://apps.apple.com/us/app/windows-app/id1295203466" target="_blank" rel="noopener noreferrer">Windows App</a> from the Mac App Store. <br> On <strong>iOS</strong> or <strong>iPadOS</strong>, install <a href="https://apps.apple.com/us/app/windows-app-mobile/id714464092" target="_blank" rel="noopener noreferrer">Windows App Mobile</a> from the App Store. <br> Not supported on <strong>Android</strong>. <a href="docs/#fnref2" class="footnote-backref">↩︎</a></p></li><li id="fn3" class="footnote-item"><p>The web client requires RAWeb to be installed on a server with Windows Subsystem for Linux 2 (WSL2). <a href="docs/#fnref3" class="footnote-backref">↩︎</a></p></li></ol></section>`,8)])}}},Cu={id:`appContent`},wu={class:`search-box-container`},Tu={key:0,class:`search-box-results`},Eu={key:1,class:`search-box-result center`},Du={key:2,class:`search-box-result center`},Ou={key:3,class:`search-box-result center`},ku={key:5,style:{height:`3px`}},Au={id:`page`,"data-pagefind-body":``},ju=T(_({__name:`Documentation`,setup(e){let t=p(!1);async function n(e){if(e.data.type===`fetch-queue`){let n=e.data.backgroundFetchQueueLength>0;t.value=n}}let f=p(!1);C(()=>{ue(n).then(e=>{e===`SSL_ERROR`&&(f.value=!0)})});let _=p(!1);Ce.then(()=>{_.value=!0});let{t:y}=u(),T=oe(()=>_.value),D=p(!1);J(()=>{T.value&&setTimeout(()=>{ye().then(()=>{D.value=!0})},300)});function O(e){let t=[];function n(e,t,r){let[i,...a]=e;if(!i)return;let o=t.find(e=>e.label===i);o||(o={label:i,children:[]},t.push(o)),a.length===0?Object.assign(o,r,{label:i,children:o.children}):n(a,o.children,r)}for(let r of e)r.name&&n(String(r.name).replace(/\/+$/,``).split(`/`).filter(Boolean),t,r);return t}function k(e,t){if(!t)return;e.preventDefault();let n=new URL(t,window.location.origin),r=new URL(window.location.href);if(n.pathname===r.pathname){let e=document.querySelector(`#app main > #page`);Ie(e).then(async()=>{document.location.hash=n.hash,document.querySelector(`#app main`)?.scrollTo(0,0),await be(e)})}else j.push(t)}function A(e){return e.map(e=>({name:R[e.label]?.label||e.label,type:`category`,children:e.children.map(e=>{let t=[{name:String(e.meta?.nav_title||e.meta?.title||e.name),href:e.path,onClick:t=>k(t,e.path)},...e.children.map(e=>({name:String(e.meta?.nav_title||e.meta?.title||e.name),href:e.path,onClick:t=>k(t,e.path)})).filter(Ne)].filter(e=>e.name!==`undefined`);return t.length===1?{name:t[0].name,icon:R[e.label]?.icon,href:t[0].href,onClick:t[0].onClick}:{name:R[e.label]?.label||e.label,icon:R[e.label]?.icon,type:`expander`,children:t}}).sort((e,t)=>e.name.localeCompare(t.name))})).sort((e,t)=>e.name.localeCompare(t.name)).sort(e=>e.name===`User Guide`?-1:1)}let j=se(),M=j.getRoutes(),P=M.find(e=>e.name===`index`),F=M.filter(e=>e.name?.toString().startsWith(`(welcome)/`)),I=[P,...F].filter(Ne),xe=O(M.filter(e=>!I.some(t=>t.name===e.name)))||[],R={"(user-guide)":{label:`User Guide`},"(administration)":{label:`Administration`},"(development)":{label:`Development`},authentication:{label:`Authentication`,icon:ie},"simple-mode":{icon:le},settings:{label:`Interface options`,icon:c},favorites:{label:`Favorites`,icon:i},"connection-methods":{icon:ce},"view-modes":{icon:fe},properties:{label:`Properties`,icon:me},workspaces:{label:`Workspaces`,icon:s},"publish-resources":{label:`Publishing Resources`,icon:_e},policies:{label:`Policies`,icon:De},security:{label:`Security`,icon:de},"reverse-proxy":{label:`Reverse proxies`,icon:a},deployment:{label:`Deployment`,icon:s},uninstall:{label:`Uninstall RAWeb`,icon:d},installation:{label:`Install RAWeb`,icon:we},"dev-documentation":{label:`Creating documentation`,icon:Re},"dev-environment":{icon:o},"get-started":{label:`Get started`,icon:ae},"supported-environments":{label:`Supported Environments`,icon:re},"custom-content":{label:`Custom Content`,icon:ze},"code-signing":{label:`Code signing`,icon:We},"wake-on-lan":{icon:m},"testing-wake-on-lan":{icon:m},"web-client":{label:`Web client`,icon:`<svg viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" fill="none" style="fill: none !important;">
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="12"
                  d="M96 170c40.869 0 74-33.131 74-74 0-40.87-33.131-74-74-74-40.87 0-74 33.13-74 74 0 40.869 33.13 74 74 74Z"
                />
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="12"
                  d="M126 52 98 80l28 28M66 84l28 28-28 28"
                />
              </svg>`}},Te=A(O(F)),Oe=A(xe),ke=[{name:`Home`,href:P?.path,icon:r},...Te[0]?.children||[],{name:`hr`},...Oe,{name:`footer`,type:`navigation`,children:[{name:`hr`},{name:`View on GitHub`,href:`https://github.com/kimmknight/raweb`,icon:`<svg width="98" height="96" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" fill="currentColor"/></svg>`},{name:`Submit a bug report`,href:`https://github.com/kimmknight/raweb/issues`,icon:pe}]}],H=p(B?window.innerWidth:0);function U(){H.value=window.innerWidth}C(()=>{window.addEventListener(`resize`,U)}),Ee(()=>{window.removeEventListener(`resize`,U)}),C(()=>{if(!window.location.hash)return;let e=document.querySelector(window.location.hash);e&&e instanceof HTMLElement&&document.querySelector(`#app main`)?.scrollTo(0,e.offsetTop-32)}),je(()=>D.value,()=>{let e=window.location.hash;e&&requestAnimationFrame(()=>{document.querySelectorAll(e).forEach(e=>{e.classList.add(`router-target`)})})});let W=p(``),G=p([]),K=p(!1);J(e=>{if(W.value,!B||!window.pagefind)return;let t=W.value.trim();if(!t){G.value=[],K.value=!1;return}let n=!1;e(()=>{n=!0}),K.value=!0,window.pagefind.debouncedSearch(t).then(async e=>{if(n)return;let t=await Promise.all((e?.results||[]).slice(0,5).map(e=>e.data()));G.value=t}).finally(()=>{n||(K.value=!1)})});let q=p(!1);function Pe(){q.value=!0}function Fe(e){e.relatedTarget&&e.relatedTarget instanceof HTMLElement&&e.currentTarget&&e.currentTarget instanceof HTMLElement&&e.currentTarget.contains(e.relatedTarget)||(q.value=!1)}function Y(){let e=document.activeElement;if(e){let t=e.previousElementSibling;t?(e.setAttribute(`tabindex`,`-1`),t.focus(),t.setAttribute(`tabindex`,`0`)):Z()}}function X(){let e=document.activeElement;if(e){let t=e.nextElementSibling;for(;t&&!t.hasAttribute(`tabindex`);)t=t.nextElementSibling;t&&(e.setAttribute(`tabindex`,`-1`),t.focus(),t.setAttribute(`tabindex`,`0`))}}function Le(){let e=document.querySelector(`.search-box-result`);e&&(e.focus(),e.setAttribute(`tabindex`,`0`))}function Z(){document.querySelector(`.search-box-container input`)?.focus()}function Be(e){e.length>0&&(j.push(`/docs/search?q=`+encodeURIComponent(e)),q.value=!1,W.value=``)}function Ve(e){e(),setTimeout(()=>{q.value=!0,Z()},120)}return(e,n)=>{let r=Q(`router-view`);return z(),v(S,null,[E(g(he),{forceVisible:``,loading:t.value,hideProfileMenu:``},null,8,[`loading`]),b(`div`,Cu,[E(g(ve),{"show-back-arrow":!1,variant:H.value<800?`leftCompact`:`left`,stateId:`docs-nav`,"menu-items":ke},{custom:N(({collapsed:e,toggleCollapse:t})=>[e?(z(),l(g(Ae),{key:1,onClick:e=>Ve(t),class:`search-area-icon`},{icon:N(()=>[...n[4]||=[b(`svg`,{width:`24`,height:`24`,fill:`none`,viewBox:`0 0 24 24`,xmlns:`http://www.w3.org/2000/svg`},[b(`path`,{d:`M10 2.75a7.25 7.25 0 0 1 5.63 11.819l4.9 4.9a.75.75 0 0 1-.976 1.134l-.084-.073-4.901-4.9A7.25 7.25 0 1 1 10 2.75Zm0 1.5a5.75 5.75 0 1 0 0 11.5 5.75 5.75 0 0 0 0-11.5Z`,fill:`currentColor`})],-1)]]),_:1},8,[`onClick`])):(z(),v(`div`,{key:0,class:`search-area`,onFocusin:Pe,onFocusout:Fe},[b(`div`,wu,[E(g(Me),{value:W.value,"onUpdate:value":n[0]||=e=>W.value=e,placeholder:g(y)(`docs.search.placeholder`),onKeydown:n[1]||=V(e=>Le(),[`down`]),onSubmit:Be,showSubmitButton:``},null,8,[`value`,`placeholder`])]),q.value?(z(),v(`div`,Tu,[G.value.length>0?(z(!0),v(S,{key:0},ne(G.value,(e,t)=>(z(),l(g(ee),{class:`search-box-result`,href:e.raw_url,key:e.raw_url,onClick:Se(t=>{g(j).push(e.raw_url||`/docs/`),W.value=``,q.value=!1},[`prevent`]),tabindex:t===0?`0`:`-1`,onKeydown:[n[2]||=V(()=>Y(),[`up`]),n[3]||=V(()=>X(),[`down`])]},{default:N(()=>[w(x(e.meta.nav_title||e.meta.title),1)]),_:2},1032,[`href`,`onClick`,`tabindex`]))),128)):h(``,!0),K.value&&G.value.length===0?(z(),v(`div`,Eu,[E(g(He),{size:16}),w(` `+x(g(y)(`docs.search.searching`)),1)])):G.value.length===0&&!W.value?(z(),v(`div`,Du,x(g(y)(`docs.search.typeToSearch`)),1)):G.value.length===0?(z(),v(`div`,Ou,x(g(y)(`docs.search.noResults`)),1)):h(``,!0),K.value?(z(),l(g(te),{key:4})):(z(),v(`div`,ku))])):h(``,!0)],32))]),_:1},8,[`variant`]),b(`main`,null,[b(`div`,Au,[E(r,null,{default:N(({Component:e})=>[E(g(L),{variant:`title`,tag:`h1`,class:`page-title`,"data-pagefind-meta":`title`},{default:N(()=>[w(x(g(j).currentRoute.value.meta.title),1)]),_:1}),(z(),l(ge(e)))]),_:1})])])])],64)}}}),[[`__scopeId`,`data-v-488d2142`]]),Mu={key:0,class:`please-wait`},Nu=[`href`,`onClick`],Pu={class:`result`},Fu=T(_({__name:`DocumentationSearchResults`,setup(e){let{t}=u(),n=se();function r(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function i(e,t){if(!t)return e;let n=RegExp(`(${r(t)})`,`gi`);return e.replace(n,`<mark>$1</mark>`)}let a=p([]),o=p(!1);return J(e=>{if(!B||!window.pagefind||!n.currentRoute.value.query.q||typeof n.currentRoute.value.query.q!=`string`)return;let t=n.currentRoute.value.query.q.trim();if(!t){a.value=[],o.value=!1;return}let r=!1;e(()=>{r=!0}),o.value=!0,window.pagefind.debouncedSearch(t).then(async e=>{if(r)return;let n=(await Promise.all((e?.results||[]).slice(0,10).map(e=>e.data()))).map(e=>(e.excerpt=Fe.sanitize(e.excerpt.replaceAll(`&gt;`,`>`).replaceAll(`&lt;`,`<`).replaceAll(`<mark>`,``).replaceAll(`</mark>`,``),{ALLOWED_TAGS:[`mark`]}),e.excerpt=i(e.excerpt,t),e));a.value=n}).finally(()=>{r||(o.value=!1)})}),J(()=>{a.value.length>0&&Le(()=>{let e=document.querySelector(`a.result-link`);e&&e.focus()})}),(e,r)=>(z(),v(S,null,[o.value?(z(),v(`div`,Mu,[E(g(He)),E(g(L),{variant:`bodyStrong`},{default:N(()=>[w(x(g(t)(`pleaseWait`)),1)]),_:1})])):h(``,!0),o.value?h(``,!0):(z(),l(g(L),{key:1,variant:`title`,tag:`h1`,class:`page-title`,block:``},{default:N(()=>[w(x(g(t)(`docs.search.title`,{query:g(n).currentRoute.value.query.q})),1)]),_:1})),(z(!0),v(S,null,ne(a.value,e=>(z(),v(`a`,{href:e.raw_url,onClick:Se(t=>g(n).push(e.raw_url||`/docs/`),[`prevent`]),class:`result-link`},[b(`article`,Pu,[E(g(L),{tag:`h1`,variant:`subtitle`,block:``},{default:N(()=>[w(x(e.meta.title||e.meta.nav_title),1)]),_:2},1024),E(g(L),{innerHTML:e.excerpt},null,8,[`innerHTML`])])],8,Nu))),256)),!o.value&&a.value.length===0?(z(),l(g(L),{key:2,variant:`body`},{default:N(()=>[w(x(g(t)(`docs.search.noResults`)),1)]),_:1})):h(``,!0)],64))}}),[[`__scopeId`,`data-v-60704b25`]]);async function Iu({ssr:e=!1,initialPath:r}={}){let i=n((e===!0?D:O)(ju)),a=await Ce,o=Object.assign({"../docs/(administration)/deployment/index.md":Ke,"../docs/(administration)/installation/index.md":Xe,"../docs/(administration)/installation/updates/index.md":tt,"../docs/(administration)/policies/alert-banners/index.md":at,"../docs/(administration)/policies/block-workspace-auth/index.md":ft,"../docs/(administration)/policies/centralized-publishing/index.md":vt,"../docs/(administration)/policies/change-password/index.md":Tt,"../docs/(administration)/policies/combine-alike-apps/index.md":jt,"../docs/(administration)/policies/configure-aliases/index.md":Gt,"../docs/(administration)/policies/connection-method-rdpFile/index.md":$t,"../docs/(administration)/policies/connection-method-rdpProtocolUrl/index.md":sn,"../docs/(administration)/policies/connection-window/index.md":pn,"../docs/(administration)/policies/duo-mfa/index.md":xn,"../docs/(administration)/policies/favorites/index.md":Dn,"../docs/(administration)/policies/flatten-folders/index.md":Nn,"../docs/(administration)/policies/forced-language/index.md":zn,"../docs/(administration)/policies/fulladdress-override/index.md":Gn,"../docs/(administration)/policies/gateway-certs/index.md":$n,"../docs/(administration)/policies/hide-ports/index.md":ar,"../docs/(administration)/policies/icon-backgrounds/index.md":dr,"../docs/(administration)/policies/inject-rdp-properties/index.md":_r,"../docs/(administration)/policies/log-files/index.md":Cr,"../docs/(administration)/policies/logintc-mfa/index.md":Ar,"../docs/(administration)/policies/manage-rdp-signatures/index.md":Ir,"../docs/(administration)/policies/override-app-icons/index.md":Hr,"../docs/(administration)/policies/show-multiuser-names/index.md":Jr,"../docs/(administration)/policies/simple-mode/index.md":ei,"../docs/(administration)/policies/status-bar/index.md":oi,"../docs/(administration)/policies/sudo/index.md":pi,"../docs/(administration)/policies/test-login-form/index.md":yi,"../docs/(administration)/policies/user-cache/index.md":Ti,"../docs/(administration)/policies/web-client/index.md":Mi,"../docs/(administration)/publish-resources/export/index.md":zi,"../docs/(administration)/publish-resources/file-type-associations/index.md":qi,"../docs/(administration)/publish-resources/index.md":ma,"../docs/(administration)/publish-resources/reconnection/index.md":ba,"../docs/(administration)/publish-resources/resource-folder-permissions/index.md":Pa,"../docs/(administration)/reverse-proxy/nginx/index.md":za,"../docs/(administration)/security/authentication/index.md":Ga,"../docs/(administration)/security/error-5003/index.md":Za,"../docs/(administration)/security/error-5017/index.md":ro,"../docs/(administration)/security/host-system-drives/index.md":lo,"../docs/(administration)/security/mfa/index.md":mo,"../docs/(administration)/security/password-guessing/index.md":yo,"../docs/(administration)/security/rdp-file-signing/index.md":Eo,"../docs/(administration)/supported-environments/index.md":Ao,"../docs/(administration)/supported-environments/web-client-support/index.md":Lo,"../docs/(administration)/uninstall/index.md":Wo,"../docs/(administration)/web-client/about/index.md":Jo,"../docs/(administration)/web-client/errors/index.md":$o,"../docs/(administration)/web-client/prerequisites/index.md":is,"../docs/(development)/code-signing/index.md":us,"../docs/(development)/code-signing/policy/index.md":hs,"../docs/(development)/code-signing/privacy-policy/index.md":bs,"../docs/(development)/custom-content/index.md":Ts,"../docs/(development)/dev-documentation/links/index.md":As,"../docs/(development)/dev-documentation/screenshots/index.md":Ps,"../docs/(development)/dev-environment/index.md":zs,"../docs/(development)/pr-previews/index.md":Ws,"../docs/(development)/testing-wake-on-lan/index.md":Ys,"../docs/(user-guide)/authentication/change-password/index.md":nc,"../docs/(user-guide)/authentication/sign-in/index.md":sc,"../docs/(user-guide)/authentication/sign-out/index.md":dc,"../docs/(user-guide)/connection-methods/index.md":_c,"../docs/(user-guide)/favorites/index.md":Cc,"../docs/(user-guide)/properties/index.md":Oc,"../docs/(user-guide)/settings/combined-mode/index.md":Nc,"../docs/(user-guide)/settings/flatten-folders/index.md":Rc,"../docs/(user-guide)/settings/hide-ports/index.md":Wc,"../docs/(user-guide)/settings/icon-backgrounds/index.md":Yc,"../docs/(user-guide)/settings/language/index.md":$c,"../docs/(user-guide)/simple-mode/index.md":al,"../docs/(user-guide)/view-modes/index.md":gl,"../docs/(user-guide)/wake-on-lan/index.md":xl,"../docs/(user-guide)/web-client/index.md":kl,"../docs/(user-guide)/workspaces/index.md":Gl,"../docs/(welcome)/get-started/index.md":Xl,"../docs/index.md":tu}),s=await Promise.all(Object.entries(o).map(async([e,{default:t,...n}])=>{let r=e.replace(`../docs/`,``).replace(`/index.md`,`/`).toLowerCase();if(r===`index.md`&&(r=`index`),n)for(let[e,t]of Object.entries(n))t&&typeof t==`string`&&t.includes(`$t{{`)&&(n[e]=t.replaceAll(/\$t\{\{\s*([^\}]+)\s*\}\}/g,(e,t)=>a(t.trim(),{lng:`en-US`})));let i={path:`/docs/`+(r===`index`?``:r.replace(`(user-guide)/`,``).replace(`(administration)/`,``).replace(`(welcome)/`,``).replace(`(development)/`,``)),name:r,meta:{...n},component:t||Te};return[i,...(Array.isArray(n.redirects)&&n.redirects.every(e=>typeof e==`string`)?n.redirects:[]).map(e=>({path:`/docs/${e.replace(/^\//,``)}`,redirect:i.path}))]})).then(e=>e.flat()),c=e===!0?Z():Be(),l=Ue({history:c,routes:[{path:`/:pathMatch(.*)*`,component:Te,props:{variant:`docs`}},{path:`/:pathMatch(.*[^/])`,redirect:e=>`/${e.params.pathMatch}/`},{path:`/docs/search/`,component:Fu},...s],strict:!0,scrollBehavior(t,n){if(e)return;let r=document.querySelector(`#app main`);if(r){if(d.restoreScrollRequested){let e=u.get(t.fullPath);if(e)return r.scrollTo(e.left,e.top),d.restoreScrollRequested=!1,!1}if(t.hash)return new Promise(e=>{requestAnimationFrame(()=>{let n=document.querySelector(t.hash);n&&n instanceof HTMLElement&&r.scrollTo(0,n.offsetTop-32),e(!1)})});r.scrollTo(0,0)}}}),u=new Map;e||l.beforeEach((e,t)=>{let n=document.querySelector(`#app main`);n&&t.fullPath&&u.set(t.fullPath,{left:n.scrollLeft,top:n.scrollTop})}),e||c.listen(()=>{d.restoreScrollRequested=!0});let d=y({animating:!1,restoreScrollRequested:!1});e||(l.beforeEach(async(e,t)=>{if(e.path===t.path)return;let n=document.querySelector(`#app main > #page`);d.animating=!0,await Ie(n)}),l.afterEach(async(e,t)=>{let n=document.querySelector(`#app main > #page`);await be(n),d.animating=!1})),e||(l.afterEach(e=>{e.hash&&requestAnimationFrame(()=>{document.querySelectorAll(e.hash).forEach(e=>{e.classList.add(`router-target`)})})}),l.beforeEach(()=>{document.querySelectorAll(`.router-target`).forEach(e=>{e.classList.remove(`router-target`)})})),e||l.afterEach(e=>{document.title=e.meta.title?`${e.meta.title} - RAWeb Wiki`:`RAWeb Wiki`});let f=G();await F(f).fetchData();let p=F(f);e||await import(`${p.iisBase}lib/assets/pagefind/pagefind.js?buildId=1e37f5ae-f3e4-4810-ba6d-37669feda0eb`).then(async e=>{window.pagefind=e.default??e,await window.pagefind?.init()}).catch(e=>{console.error(`Failed to load pagefind bundle:`,e)}),e||t(),i.use(f),i.use(l);let{CodeBlock:m,PolicyDetails:h,InfoBar:ee}=await Pe(async()=>{let{CodeBlock:e,PolicyDetails:t,InfoBar:n}=await import(`./components-DfdY4GFs.js`);return{CodeBlock:e,PolicyDetails:t,InfoBar:n}},__vite__mapDeps([0,1,2,3]));return i.component(`CodeBlock`,m),i.component(`PolicyDetails`,h),i.component(`InfoBar`,ee),i.provide(`docsNavigationContext`,d),i.directive(`swap`,(e,t)=>{e.parentNode&&(e.outerHTML=t.value)}),i.config.globalProperties.docsNavigationContext=d,r&&await l.replace(r),await l.isReady(),{app:i,router:l}}if(typeof window<`u`){let{app:e}=await Iu();e.mount(`#app`)}