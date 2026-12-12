
'use strict';

(function () {
  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Contact form validation (demo only: nothing is sent or stored)
  var form = document.getElementById('contact');

  if (form) {
    var rules = {
      name: function (v) {
        return v.length >= 2 ? '' : 'Enter a name with at least 2 characters.';
      },
      email: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
          ? ''
          : 'Enter a valid email address, like name@example.com.';
      },
      subject: function (v) {
        return v.length >= 2 ? '' : 'Enter a subject with at least 2 characters.';
      },
      message: function (v) {
        return v.length >= 10 && v.length <= 500
          ? ''
          : 'Write a message between 10 and 500 characters.';
      }
    };

    var status = document.getElementById('status');

    function check(id) {
      var el = document.getElementById(id);
      var msg = rules[id](el.value.trim());

      document.getElementById(id + '-err').textContent = msg;
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');

      if (msg) {
        el.setAttribute('aria-describedby', id + '-err');
      } else {
        el.removeAttribute('aria-describedby');
      }

      return !msg;
    }

    Object.keys(rules).forEach(function (id) {
      document.getElementById(id).addEventListener('blur', function () {
        check(id);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var results = Object.keys(rules).map(check);
      var firstBad = Object.keys(rules)[results.indexOf(false)];

      status.className = results.every(Boolean) ? 'ok' : 'bad';

      if (firstBad) {
        status.textContent = 'Please fix the highlighted fields.';
        document.getElementById(firstBad).focus();
      } else {
        status.textContent = 'Validation passed. This is a demo, so your message was not sent or stored.';
        form.reset();
      }
    });
  }

  // Pipeline sample simulation
  var list = document.getElementById('stages');

  if (list) {
    var items = Array.prototype.slice.call(list.children);
    var labels = {
      ok: 'Completed',
      run: 'Running',
      wait: 'Queued',
      plan: 'Planned'
    };

    var initial = ['ok', 'ok', 'run', 'wait', 'wait', 'plan'];
    var step = 2;

    var pct = document.getElementById('pct');
    var fill = document.getElementById('pipeline-progress');
    var adv = document.getElementById('advance');
    var reset = document.getElementById('reset');

    function render() {
      items.forEach(function (li, i) {
        var s = i < step
          ? 'ok'
          : i === step
            ? 'run'
            : initial[i] === 'plan' && i > step
              ? 'plan'
              : 'wait';

        li.className = 'stage ' + s;
        li.querySelector('.badge').textContent = labels[s];
      });

      var p = Math.round(step / items.length * 100);

      pct.textContent = p + '%';
      fill.value = p;

      adv.disabled = step >= items.length;
      adv.textContent = step >= items.length
        ? 'Sample complete'
        : 'Simulate next step';
    }

    adv.addEventListener('click', function () {
      if (step < items.length) {
        step++;
        render();
      }
    });

    reset.addEventListener('click', function () {
      step = 2;
      render();
    });

    render();
  }
})();
