import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { ZenNavbarComponent } from 'zenith-suite';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterOutlet,ZenNavbarComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  moduleTitle = "FrontDoor";
  moduleSubTitle = "Service Delivery Portal";
  menuItems = [
    {
      label: 'Connect',
      link: '/Connect/Home',
      icon: 'inlife',
      subMenuItems: [
        { label: 'Requests', link: '/Connect/MyRequests', icon: 'requests' },
        { label: 'Bulletin', link: '/Connect/Bulletin', icon: 'opportunities' },
        { label: 'Forum', link: '/Connect/Forum', icon: 'commercialrisk' },
        // { label: 'KnowledgeBase', link: '/Connect/KnowledgeBase', icon: 'obligations' },
        // { label: 'Templates', link: '/Connect/Templates', icon: 'compliance' },
      ],
    },
    {
      label: 'Hub',
      link: '/Hub/Home',
      icon: 'governance',
      subMenuItems: [
        { label: 'Triage', link: '/Hub/Triage', icon: 'triage' },
        { label: 'Queues', link: '/Hub/Queues', icon: 'decisionlog' },
        { label: 'Workload', link: '/Hub/Workload', icon: 'actionlog' },
        { label: 'Knowledge Center', link: '/Hub/KnowledgeCenter', icon: 'obligations' },
        // { label: 'Complaints', link: '/Governance/ClientCompliantsLog', icon: 'cclog' },
        // { label: 'Compliance', link: '/Governance/Compliance', icon: 'compliance' },
        // { label: 'Control Plan', link: '/Governance/ControlPlan', icon: 'controls' },
        // { label: 'Control Audit', link: '/Governance/ControlAudit', icon: 'audit' },
      ],
    },
    {
      label: 'Deliver',
      link: '/Deliver/Home',
      icon: 'deliver-1',
      subMenuItems: [
        { label: 'MyWorkspace', link: '/Deliver/MyWorkspace', icon: 'myworkspace' },
        { label: 'MyCapacity', link: '/Deliver/MyCapacity', icon: 'capacity' },
        { label: 'Knowledge Center', link: '/Deliver/KnowledgeCenter', icon: 'obligations' },
        { label: 'Quality Check', link: '/Deliver/QualityCheck', icon: 'qualitycheck' },
        // { label: 'Actions', link: '/Governance/ActionLog', icon: 'actionlog' },
        // { label: 'Complaints', link: '/Governance/ClientCompliantsLog', icon: 'cclog' },
        // { label: 'Compliance', link: '/Governance/Compliance', icon: 'compliance' },
        // { label: 'Control Plan', link: '/Governance/ControlPlan', icon: 'controls' },
        // { label: 'Control Audit', link: '/Governance/ControlAudit', icon: 'audit' },
      ],
    },
    {
      label: 'Analytics',
      link: '/Insights/Home',
      icon: 'insights',
      subMenuItems: [
        { label: 'Summary', link: '/Insights/Executive', icon: 'dashboards' },
        { label: 'KPIs', link: '/Insights/KPIs', icon: 'kpis' },
        { label: 'Delivery', link: '/Insights/ServiceArea', icon: 'kpis' },
        { label: 'Performance', link: '/Insights/TeamManagement', icon: 'performance' },
        { label: 'Reports', link: '/Insights/Reports', icon: 'reports' },
      ],
    },
    {
      label: 'Admin',
      link: '/Admin/Home',
      icon: 'admin',
      subMenuItems: [
        // { label: 'Permissions', link: '/Admin/Permissions', icon: 'permissions' },
        { label: 'Settings', link: '/Admin/Settings', icon: 'settings' },
        { label: 'Configuration', link: '/Admin/Configuration', icon: 'configuration' },
        { label: 'Profiles', link: '/Admin/Profiles', icon: 'profiles' },
      ],
    },
  ];
}
