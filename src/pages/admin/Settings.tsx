
import React, { useState } from 'react';
import { mockSettings } from '../../mock/data';
import { useToast } from '../../context/ToastContext';
import type { Settings } from '../../types';
import { Button } from '../../components/ui/base';
import { Input, Label } from '../../components/ui/form-elements';
import { Save } from 'lucide-react';

const SettingsPage: React.FC = () => {
    const [settings, setSettings] = useState<Settings>(mockSettings);
    const [currencies, setCurrencies] = useState(mockSettings.allowed_currencies.join(', '));

    const { showToast } = useToast();

    const handleSave = () => {
        const newSettings = {
            ...settings,
            allowed_currencies: currencies.split(',').map(c => c.trim())
        };
        // Mock save
        Object.assign(mockSettings, newSettings);
        localStorage.setItem('pom_settings', JSON.stringify(newSettings));
        showToast('System Settings updated successfully!', 'success');
    };

    return (
        <div className="max-w-2xl space-y-6">
            <h1 className="text-3xl font-bold">Admin Settings</h1>

            <div className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label>Manager Approval Limit</Label>
                        <Input
                            type="number"
                            value={settings.manager_approval_limit}
                            onChange={(e) => setSettings({ ...settings, manager_approval_limit: Number(e.target.value) })}
                        />
                        <p className="text-xs text-gray-500 mt-1">If PO Total &gt; Limit, sends to CEO.</p>
                    </div>
                    <div>
                        <Label>PO Date Past Days Limit</Label>
                        <Input
                            type="number"
                            value={settings.po_date_past_days_limit}
                            onChange={(e) => setSettings({ ...settings, po_date_past_days_limit: Number(e.target.value) })}
                        />
                        <p className="text-xs text-gray-500 mt-1">Warn if PO date is older than X days.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label>Escalation Days</Label>
                        <Input
                            type="number"
                            value={settings.escalation_days}
                            onChange={(e) => setSettings({ ...settings, escalation_days: Number(e.target.value) })}
                        />
                        <p className="text-xs text-gray-500 mt-1">Days before auto-escalation.</p>
                    </div>
                    <div>
                        <Label>Auto-Close Days</Label>
                        <Input
                            type="number"
                            value={settings.auto_close_days}
                            onChange={(e) => setSettings({ ...settings, auto_close_days: Number(e.target.value) })}
                        />
                        <p className="text-xs text-gray-500 mt-1">Days after approval to auto-close.</p>
                    </div>
                </div>

                <div>
                    <Label>Allowed Currencies (comma separated)</Label>
                    <Input
                        value={currencies}
                        onChange={(e) => setCurrencies(e.target.value)}
                        placeholder="AED, USD, EUR, GBP"
                    />
                </div>

                <div>
                    <Label>Google Drive Folder ID (Optional)</Label>
                    <Input
                        value={settings.google_drive_folder_id || ''}
                        onChange={(e) => setSettings({ ...settings, google_drive_folder_id: e.target.value })}
                        placeholder="Folder ID from Google Drive URL"
                    />
                </div>

                <div className="pt-4">
                    <Button onClick={handleSave}>
                        <Save className="w-4 h-4 mr-2" /> Save Settings
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
