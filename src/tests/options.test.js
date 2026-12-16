/************************************************************************
 * This file is part of Inline List Edit for EspoCRM.
 *
 * Copyright (C) 2026 Alexis SANTIN
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 ************************************************************************/

import assert from 'node:assert/strict';
import test from 'node:test';

import {
    getDefault,
    getDefaultSettings,
    getUserOptionList,
    getValue,
    isEnabled,
    isOn,
    isUserEditable,
    toStoredValue,
} from '../files/client/custom/modules/inline-list-edit/src/utils/options.js';

/** Settings or preferences holding the given values. */
const store = (values = {}) => ({get: name => values[name]});

const OPTIONS = ['inlineListEditActive', 'inlineListEditCellClick'];

test('options keep their usual behaviour while nothing is set', () => {
    for (const name of OPTIONS) {
        assert.equal(getDefault(store(), name), true, name);
        assert.equal(isUserEditable(store(), name), true, name);
        assert.equal(isOn(store(), store(), name), true, name);
    }
});

test('the switch is the existing inlineListEditEnabled setting', () => {
    assert.equal(isEnabled(store()), true);
    assert.equal(isEnabled(store({inlineListEditEnabled: false})), false);
    assert.equal(isOn(store({inlineListEditEnabled: false}), store(), 'inlineListEditActive'), false);
});

test('a user without a choice follows the administrator', () => {
    const config = store({inlineListEditCellClick: false});

    assert.equal(getValue(config, store(), 'inlineListEditCellClick'), false);
    assert.equal(getValue(config, store({inlineListEditCellClick: null}), 'inlineListEditCellClick'), false);
    assert.equal(getValue(config, null, 'inlineListEditCellClick'), false);
});

test('a user choice applies while users may change the option', () => {
    assert.equal(getValue(store(), store({inlineListEditActive: false}), 'inlineListEditActive'), false);
    assert.equal(getValue(store({inlineListEditCellClick: false}), store({inlineListEditCellClick: true}), 'inlineListEditCellClick'), true);
});

test('a user choice is ignored once users may no longer change the option', () => {
    const config = store({inlineListEditActive: true, inlineListEditActiveUserEditable: false});

    assert.equal(getValue(config, store({inlineListEditActive: false}), 'inlineListEditActive'), true);
});

test('a value the option does not allow falls back to the default', () => {
    assert.equal(getDefault(store({inlineListEditActive: 'off'}), 'inlineListEditActive'), true);
    assert.equal(getValue(store(), store({inlineListEditCellClick: 0}), 'inlineListEditCellClick'), true);
});

test('users see the options the administrator lets them change, in order', () => {
    assert.deepEqual(getUserOptionList(store()), OPTIONS);
    assert.deepEqual(getUserOptionList(store({inlineListEditActiveUserEditable: false})), ['inlineListEditCellClick']);
    assert.deepEqual(getUserOptionList(store({inlineListEditEnabled: false})), []);
});

test('a choice equal to the administrator value is not stored', () => {
    assert.equal(toStoredValue(store(), 'inlineListEditActive', true), null);
    assert.equal(toStoredValue(store(), 'inlineListEditActive', false), false);
    assert.equal(toStoredValue(store({inlineListEditCellClick: false}), 'inlineListEditCellClick', false), null);
});

test('the administration page starts the options from the usual behaviour', () => {
    assert.deepEqual(getDefaultSettings(), {
        inlineListEditActive: true,
        inlineListEditActiveUserEditable: true,
        inlineListEditCellClick: true,
        inlineListEditCellClickUserEditable: true,
    });
});
